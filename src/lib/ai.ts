import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { Authority, Marking, Question, Subtopic, Topic } from "./types";

// All AI features answer only from the topic's closed library (the tutor's
// notes and the authorities they cite). Nothing reaches a student without
// tutor approval, except the study helper, which is grounded and cites sources.

const MODEL = "claude-opus-5-5";

export type Library = { topic: Topic; subtopics: Subtopic[]; authorities: Authority[] };

export function aiConfigured(): boolean {
  if (process.env.AI_DEMO_MODE === "1") return false;
  return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
}

let client: Anthropic | null = null;
function getClient() {
  client ??= new Anthropic();
  return client;
}

function libraryText(lib: Library): string {
  const notes = lib.subtopics.map((s) => `### ${s.position}. ${s.title}\n${s.body}`).join("\n\n");
  const auth = lib.authorities.map((a) => `- [${a.kind}] ${a.name} ${a.citation}: ${a.note}`).join("\n");
  return `<course_library topic="${lib.topic.title}" course="${lib.topic.course}">
<tutor_notes>
${notes}
</tutor_notes>
<authorities>
${auth}
</authorities>
</course_library>`;
}

const BASE_RULES = `You support a tutor who prepares law graduates for the Mauritian Bar examinations. Examiners set open-ended problem scenarios and expect answers written as a practising lawyer would: identify the issues, state the law with authority, apply it to the facts, and conclude.

Accuracy rules, which matter more than anything else:
- Use only the law and authorities in the course library below. Do not rely on outside knowledge of the law.
- Never invent a case, statute or section number. If a point is not covered by the library, say "not covered in the course material" instead of guessing.
- When you name an authority, use its name and citation exactly as the library gives it.
- If the student cites an authority that is not in the library, do not treat it as good law; flag it for the tutor to check.`;

function system(lib: Library): Anthropic.Beta.Messages.BetaTextBlockParam[] {
  // Stable per topic, so it is cached across requests for the same topic.
  return [{ type: "text", text: `${BASE_RULES}\n\n${libraryText(lib)}`, cache_control: { type: "ephemeral" } }];
}

async function run<T extends z.ZodType>(
  lib: Library,
  schema: T,
  userText: string,
  effort: "low" | "medium" | "high",
): Promise<z.infer<T>> {
  const response = await getClient().beta.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: system(lib),
    output_config: { effort, format: betaZodOutputFormat(schema) },
    messages: [{ role: "user", content: userText }],
  });
  if (response.stop_reason === "refusal") {
    throw new Error("The AI declined this request. Please mark it manually.");
  }
  if (response.stop_reason === "max_tokens" || !response.parsed_output) {
    throw new Error("The AI response was incomplete. Please try again.");
  }
  return response.parsed_output as z.infer<T>;
}

// ---------- 1. First marking ----------

const MarkingSchema = z.object({
  issues: z
    .array(
      z.object({
        issue: z.string().describe("A legal issue the model answer expects"),
        status: z.enum(["found", "partial", "missed"]),
        comment: z.string().describe("One or two sentences for the tutor"),
      }),
    )
    .describe("Every issue in the model answer outline, in order"),
  authorities: z
    .array(
      z.object({
        name: z.string().describe("Authority as the student cited it"),
        used_well: z.boolean(),
        comment: z.string(),
      }),
    )
    .describe("Every authority the student cited"),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  provisional_grade: z.string().describe("e.g. 'Pass (55-59)', 'Fail (40-44)'; provisional, for the tutor"),
  summary: z.string().describe("Two or three sentences for the tutor"),
});

export async function markAnswer(lib: Library, q: Question, answer: string): Promise<Marking> {
  if (!aiConfigured()) return demoMarking(q);
  return run(
    lib,
    MarkingSchema,
    `Mark this student answer for the tutor. This is a first marking that the tutor will review; be specific and fair.

<question level="${q.level}">
${q.prompt}
</question>

<model_answer_outline>
${q.outline}
</model_answer_outline>

<student_answer>
${answer}
</student_answer>

Compare the answer against the outline issue by issue. Judge application of law to the facts, not only recall. Note structure and whether there is a clear conclusion. Flag any authority the student cites that is not in the course library.`,
    "high",
  );
}

// ---------- 2. Tutor notes -> formal feedback + corrected answer ----------

const FeedbackSchema = z.object({
  feedback: z
    .string()
    .describe("Formal feedback to the student in Markdown, written in the tutor's voice, one short paragraph per issue, ending with 2-3 action points"),
  corrected_answer: z
    .string()
    .describe("A corrected model answer in Markdown that keeps the student's good paragraphs and adds the missing analysis"),
});

export async function draftFeedback(
  lib: Library,
  q: Question,
  answer: string,
  marking: Marking,
  tutorNotes: string,
): Promise<{ feedback: string; corrected_answer: string }> {
  if (!aiConfigured()) return demoFeedback(tutorNotes);
  return run(
    lib,
    FeedbackSchema,
    `The tutor has reviewed a student's answer and written brief notes. Turn the tutor's notes into formal written feedback for the student, and write a corrected answer.

The tutor's notes are the authority: where they disagree with the first marking, follow the tutor. Do not add criticism the tutor did not make unless it is a clear legal error. Write as the tutor, addressing the student directly, in a professional and encouraging tone.

<question level="${q.level}">
${q.prompt}
</question>

<model_answer_outline>
${q.outline}
</model_answer_outline>

<student_answer>
${answer}
</student_answer>

<first_marking>
${JSON.stringify({ ...marking, citation_check: undefined, demo: undefined }, null, 2)}
</first_marking>

<tutor_notes>
${tutorNotes}
</tutor_notes>`,
    "medium",
  );
}

// ---------- 3. Study helper ----------

const HelperSchema = z.object({
  answer: z.string().describe("Answer in Markdown, short paragraphs, citing authorities from the library"),
  covered: z.boolean().describe("false if the course material does not cover the question"),
  authorities_used: z.array(z.string()).describe("Names of library authorities relied on"),
});

export async function askHelper(lib: Library, question: string) {
  if (!aiConfigured()) {
    return {
      answer:
        "_Demo mode: no Anthropic API key is set, so the study helper cannot answer yet. Add a key to `.env.local` to try it._",
      covered: false,
      authorities_used: [] as string[],
    };
  }
  return run(
    lib,
    HelperSchema,
    `A student studying this topic asks the question below. Explain clearly as a tutor would, using only the course library, and cite the authorities you rely on. If the question goes beyond the course material, say so and suggest they raise it in the live class.

<student_question>
${question}
</student_question>`,
    "low",
  );
}

// ---------- Demo mode (no API key): fixed placeholders so the flow can be tried ----------

function demoMarking(q: Question): Marking {
  return {
    demo: true,
    issues: q.outline
      .split(/\n|(?<=\.)\s+(?=\d\.)/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 5)
      .map((issue) => ({ issue, status: "partial" as const, comment: "Demo mode: add an API key for real marking." })),
    authorities: [],
    strengths: ["Demo mode placeholder."],
    weaknesses: ["Demo mode placeholder."],
    provisional_grade: "Not graded (demo mode)",
    summary: "Demo mode: no Anthropic API key is set, so this marking is a placeholder.",
  };
}

function demoFeedback(notes: string) {
  return {
    feedback: `_Demo mode: no Anthropic API key is set. With a key, your notes below become formal feedback._\n\n**Your notes:** ${notes}`,
    corrected_answer: "_Demo mode: the corrected answer appears here once an API key is set._",
  };
}

// ---------- 4. Import a PDF of notes as a draft topic ----------

const ImportSchema = z.object({
  title: z.string().describe("Topic title as the notes give it"),
  course: z.string().describe("Subject or paper, e.g. 'Criminal Procedure'"),
  summary: z.string().describe("One or two sentences on what the topic covers"),
  subtopics: z
    .array(z.object({ title: z.string(), body: z.string().describe("The notes for this section in Markdown") }))
    .describe("The notes split into 5-12 sections in their original order"),
  authorities: z
    .array(
      z.object({
        kind: z.enum(["case", "statute"]),
        name: z.string(),
        citation: z.string().describe("Exactly as written in the notes; empty string if none"),
        note: z.string().describe("What the notes say it stands for, in one sentence"),
      }),
    )
    .describe("Every case and statute the notes cite, once each"),
  questions: z
    .array(
      z.object({
        level: z.enum(["recall", "scenario", "exam"]),
        prompt: z.string(),
        outline: z.string().describe("Model answer outline: issues, law with authority, application, conclusion"),
      }),
    )
    .describe("Practice questions: about 4 recall, 2 scenario, 1 exam-style"),
  inconsistencies: z
    .array(z.string())
    .describe("Places where the notes contradict themselves, e.g. one case cited with two different references"),
});

export type ImportedTopic = z.infer<typeof ImportSchema>;

export async function importNotesPdf(pdfBase64: string, filename: string): Promise<ImportedTopic> {
  if (!aiConfigured()) throw new Error("Demo mode: add an Anthropic API key to import PDFs.");
  // Long output, so stream to avoid request timeouts.
  const stream = getClient().beta.messages.stream({
    model: MODEL,
    max_tokens: 64000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: `You convert a law tutor's study notes for the Mauritian Bar examinations into structured course content. Preserve the tutor's wording, emphasis and order as closely as possible: this is a faithful transcription into sections, not a rewrite or summary. Keep every statutory reference, case name and citation exactly as written; never correct, add or invent an authority. The notes may be a scanned document; read every page.`,
    output_config: { effort: "high", format: betaZodOutputFormat(ImportSchema) },
    messages: [
      {
        role: "user",
        content: [
          { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdfBase64 }, title: filename },
          {
            type: "text",
            text: "Turn these notes into a draft topic. Then write practice questions in the style of the Bar examination (open-ended problem scenarios needing application of law), each with a model answer outline that uses only authorities from these notes. The tutor will review everything before students see it.",
          },
        ],
      },
    ],
  });
  const response = await stream.finalMessage();
  if (response.stop_reason === "refusal") throw new Error("The AI declined to process this document.");
  if (response.stop_reason === "max_tokens" || !response.parsed_output) {
    throw new Error("The document was too long to process in one go. Try splitting the PDF.");
  }
  return response.parsed_output as ImportedTopic;
}
