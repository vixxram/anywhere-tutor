import "server-only";
import { randomInt } from "node:crypto";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { baseRules, fallbackParams, getClient, libraryText, logUsage, MAX_TOKENS, modelFor, PHOTO_NOTE, sourceBlocks, type Library, type SourceFile } from "./ai";
import { courseType } from "@/content/course-types";
import { DIFFICULTIES, makerKind, type Difficulty, type MakerBody, type MakerKind, type QuizItem } from "@/content/maker";

// Drafts for the maker. The only source is the topic's library or the pages the tutor
// gave; the tutor checks every draft before a learner can see it.

const QuizSchema = z.object({
  title: z.string().describe("A short title for the quiz"),
  questions: z.array(
    z.object({
      prompt: z.string(),
      right: z.string().describe("The one correct answer"),
      wrong: z.array(z.string()).describe("Three plausible wrong answers of similar length and form to the right one"),
      explanation: z.string().describe("One or two sentences on why the right answer is right, from the material"),
    }),
  ),
});

const CardsSchema = z.object({
  title: z.string().describe("A short title for the card set"),
  cards: z.array(z.object({ front: z.string().describe("A question, term or prompt"), back: z.string().describe("The answer, short enough to recall in one go") })),
});

const WorksheetSchema = z.object({
  title: z.string().describe("A short title for the worksheet"),
  intro: z.string().describe("One or two sentences of instructions to the learner at the top"),
  sections: z.array(
    z.object({
      title: z.string().describe("e.g. 'Section A: Key terms'"),
      instructions: z.string(),
      items: z.array(
        z.object({
          kind: z.enum(["short", "long", "choice", "truefalse", "gap"]),
          prompt: z.string().describe("The question. For a gap question, write ______ where the missing word goes"),
          options: z.array(z.string()).describe("Options for a multiple choice question; empty for every other kind"),
          marks: z.number().int(),
          answer: z.string().describe("The answer for the tutor's answer sheet, with working where there is any"),
        }),
      ),
    }),
  ),
});

function shuffled(right: string, wrong: string[]): Pick<QuizItem, "options" | "correct"> {
  const options = [...new Set([right, ...wrong].map((o) => o.trim()).filter(Boolean))].slice(0, 5);
  const first = options[0];
  for (let i = options.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return { options, correct: options.indexOf(first) };
}

export type MakeRequest = {
  kind: MakerKind;
  count: number;
  difficulty: Difficulty;
  wishes: string;
  typeId: string;
  courseId: number;
  /** The topic's library, or null when only the tutor's own pages are used. */
  lib: Library | null;
  files: SourceFile[];
  pasted: string;
};

export async function makeDraft(r: MakeRequest): Promise<{ title: string; body: MakerBody }> {
  const ct = courseType(r.typeId);
  const kind = makerKind(r.kind);
  const level = DIFFICULTIES.find((d) => d.id === r.difficulty) ?? DIFFICULTIES[1];
  const model = modelFor("make");
  const material = r.lib ? "the course library" : "the material the tutor gave";
  const schema = r.kind === "quiz" ? QuizSchema : r.kind === "cards" ? CardsSchema : WorksheetSchema;
  const how =
    r.kind === "quiz"
      ? "Each question has one clearly correct answer and three wrong ones that a learner could really believe. Never use 'all of the above' or 'none of the above', and never let the right answer stand out by its length."
      : r.kind === "cards"
        ? "One idea per card. Ask on the front, answer on the back. No card may depend on another card."
        : `Group the questions into two to four sections that get harder. Mix the kinds of question to suit the subject. Give marks that match the work each question needs.`;
  const stream = getClient().beta.messages.stream({
    model,
    max_tokens: MAX_TOKENS.make,
    ...fallbackParams(model),
    system: [
      {
        type: "text",
        text: `${baseRules(ct)}\n\nFor this task the course library means only ${r.lib ? "the library below" : "the pages and text in the request"}. ${PHOTO_NOTE}${r.lib ? `\n\n${libraryText(r.lib)}` : ""}`,
        cache_control: { type: "ephemeral" },
      },
    ],
    output_config: { effort: "medium", format: betaZodOutputFormat(schema as typeof QuizSchema) },
    messages: [
      {
        role: "user",
        content: [
          ...sourceBlocks(r.files),
          {
            type: "text",
            text: `${r.pasted ? `<tutor_material>\n${r.pasted}\n</tutor_material>\n\n` : ""}Write a draft ${kind.label.toLowerCase()} for the ${ct.terms.tutor}'s ${ct.terms.learners}, with exactly ${r.count} ${kind.unit}, using only ${material}. The ${ct.terms.tutor} checks it before anyone sees it.

Level: ${level.rule}
${how}
Spread the ${kind.unit} over the whole of the material, and do not ask the same point twice. If the material cannot support ${r.count} good ${kind.unit}, write fewer.
Write in the language of the material.${r.wishes ? `\n\n<tutor_wishes>\n${r.wishes}\n</tutor_wishes>\nFollow these wishes where they fit the rules above.` : ""}`,
          },
        ],
      },
    ],
  });
  const response = await stream.finalMessage();
  logUsage("make", model, response.usage, r.courseId);
  if (response.stop_reason === "refusal") throw new Error("A draft could not be made from this material.");
  if (response.stop_reason === "max_tokens" || !response.parsed_output) throw new Error("The draft was cut short. Ask for fewer questions, or use fewer pages.");
  const out = response.parsed_output as unknown;
  if (r.kind === "quiz") {
    const q = out as z.infer<typeof QuizSchema>;
    const questions = q.questions.map((x) => ({ prompt: x.prompt, ...shuffled(x.right, x.wrong), explanation: x.explanation })).filter((x) => x.options.length >= 2);
    return { title: q.title, body: { questions } };
  }
  if (r.kind === "cards") {
    const c = out as z.infer<typeof CardsSchema>;
    return { title: c.title, body: { cards: c.cards } };
  }
  const w = out as z.infer<typeof WorksheetSchema>;
  return { title: w.title, body: { intro: w.intro, sections: w.sections } };
}
