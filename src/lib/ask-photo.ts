import "server-only";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { fallbackParams, getClient, logUsage, MAX_TOKENS, modelFor, sourceBlocks, type AiTask, type SourceFile } from "./ai";
import { sniffType } from "./uploads";
import { getDb } from "./db";
import { PHOTO_RULES } from "@/content/ask-tools";

// Homework help from a photo. The photo goes to the model once and is never stored.

const MAX_PHOTO = 12 * 1024 * 1024;

/** The photo of a form, turned upright and made small. Null when there is none. */
export async function photoFrom(fd: FormData): Promise<SourceFile | null> {
  const f = fd.get("photo");
  if (!(f instanceof File) || f.size === 0) return null;
  if (f.size > MAX_PHOTO) throw new Error("This photo is too large. Please take it again at a lower resolution.");
  const raw = Buffer.from(await f.arrayBuffer());
  const type = sniffType(raw, f.name);
  if (!type || !["image/jpeg", "image/png", "image/webp"].includes(type)) throw new Error("Please use a photo (JPEG, PNG or WebP).");
  const sharp = (await import("sharp")).default;
  const bytes = await sharp(raw).rotate().resize({ width: 1568, height: 1568, fit: "inside", withoutEnlargement: true }).flatten({ background: "#ffffff" }).jpeg({ quality: 82 }).toBuffer();
  return { mediaType: "image/jpeg", data: bytes.toString("base64"), name: "photo" };
}

const PhotoSchema = z.object({
  readable: z.boolean().describe("false if there is no schoolwork question you can read in the photo"),
  question_read: z.string().describe("The question from the photo, copied as text, without personal details; empty if unreadable"),
  safe: z.boolean().describe("false if the photo or the question breaks a child-safety or content rule"),
  category: z.enum(["ok", "unsafe", "worried", "personal", "off_topic"]),
  covered: z.boolean().describe("false if the library does not cover the question"),
  idea: z.string().describe("The idea behind the question in two or three short sentences, or the kind message when it is not covered"),
  hints: z.array(z.string()).describe("Three hints, each one step further; empty if not covered"),
  example_question: z.string().describe("A similar question with different details; empty if not covered"),
  example_steps: z.string().describe("The similar question worked out step by step in Markdown; empty if not covered"),
});
export type PhotoAnswer = z.infer<typeof PhotoSchema>;

/** `rules` are the full system rules, with the library inside. */
export async function helpWithPhoto(task: AiTask, rules: string, photo: SourceFile, typed: string, about: string, courseId: number | null): Promise<PhotoAnswer> {
  const model = modelFor(task);
  const response = await getClient().beta.messages.parse({
    model,
    max_tokens: Math.max(MAX_TOKENS[task], 6000),
    ...fallbackParams(model),
    system: [{ type: "text", text: rules, cache_control: { type: "ephemeral" } }],
    output_config: { effort: "medium", format: betaZodOutputFormat(PhotoSchema) },
    messages: [{ role: "user", content: [...sourceBlocks([photo]), { type: "text", text: `${PHOTO_RULES}\n\n${about}${typed ? `\n<learner_says>\n${typed}\n</learner_says>` : ""}` }] }],
  });
  logUsage(task, model, response.usage, courseId);
  if (response.stop_reason === "refusal" || !response.parsed_output) {
    return { readable: true, question_read: "", safe: false, category: "unsafe", covered: false, idea: "", hints: [], example_question: "", example_steps: "" };
  }
  return response.parsed_output as PhotoAnswer;
}

export type AskAllowed = { photo: boolean; voice: boolean };

/** What this learner may use in Ask. A child run by a parent follows the parent's choice. */
export function askAllowed(userId: number): AskAllowed {
  const d = getDb();
  const managed = (d.prepare("SELECT managed_by FROM users WHERE id = ?").get(userId) as { managed_by: number | null } | undefined)?.managed_by;
  if (!managed) return { photo: true, voice: true };
  const s = d.prepare("SELECT voice, photo FROM child_settings WHERE user_id = ?").get(userId) as { voice: number; photo: number } | undefined;
  return { photo: s ? s.photo === 1 : true, voice: s?.voice === 1 };
}
