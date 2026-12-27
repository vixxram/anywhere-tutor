import "server-only";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { DATA_DIR } from "./db";
import type { SourceFile } from "./ai";

// Uploaded files live under DATA_DIR so they survive redeploys. Stored names are
// random; the uploaded name is only ever shown, never used in a path.

export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
export const MATERIALS_DIR = path.join(UPLOAD_DIR, "materials");

export const MAX_IMPORT_BYTES = 25 * 1024 * 1024; // the API's request cap is 32 MB including base64 overhead
export const MAX_IMPORT_FILES = 30;
export const MAX_MATERIAL_BYTES = 25 * 1024 * 1024;

const ZIP_TYPES: Record<string, string> = {
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

/** The real type of a file from its first bytes, or null if we don't accept it. */
export function sniffType(bytes: Buffer, filename: string): string | null {
  const head = bytes.subarray(0, 12);
  if (head.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return "image/jpeg";
  if (head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (head.subarray(0, 4).toString("latin1") === "RIFF" && head.subarray(8, 12).toString("latin1") === "WEBP") return "image/webp";
  if (head.subarray(0, 4).toString("latin1") === "GIF8") return "image/gif";
  if (head.subarray(0, 3).toString("latin1") === "ID3" || (head[0] === 0xff && (head[1] & 0xe0) === 0xe0)) return "audio/mpeg";
  if (head.subarray(4, 8).toString("latin1") === "ftyp") {
    const brand = head.subarray(8, 12).toString("latin1");
    if (/^(heic|heix|mif1|msf1)$/.test(brand)) return null; // iPhone HEIC photos: not supported
    return brand.startsWith("M4A") ? "audio/mp4" : "video/mp4";
  }
  // What browsers record: WebM (Chrome, Edge, Firefox) and Ogg. The caller knows if it is sound or picture.
  if (head[0] === 0x1a && head[1] === 0x45 && head[2] === 0xdf && head[3] === 0xa3) return "video/webm";
  if (head.subarray(0, 4).toString("latin1") === "OggS") return "audio/ogg";
  if (head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04) {
    const ext = path.extname(filename).slice(1).toLowerCase();
    return ZIP_TYPES[ext] ?? null;
  }
  return null;
}

/** Types a browser can show inline, so a tutor may make them view-only. */
export function viewableInBrowser(mime: string): boolean {
  return mime === "application/pdf" || mime.startsWith("image/") || mime.startsWith("audio/") || mime.startsWith("video/");
}

const IMPORT_TYPES = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp", "image/gif"]);

/** Files from a form field, empty inputs dropped. */
export function formFiles(fd: FormData, key: string): File[] {
  return fd.getAll(key).filter((f): f is File => f instanceof File && f.size > 0);
}

/**
 * Save the PDFs and photos for one AI import into their own folder, in upload order.
 * Returns the folder, which is what `imports.stored_path` holds for new imports.
 */
export async function saveImportFiles(files: File[]): Promise<{ dir: string; label: string }> {
  if (files.length === 0) throw new Error("Choose a PDF or photos of the pages");
  if (files.length > MAX_IMPORT_FILES) throw new Error(`Upload at most ${MAX_IMPORT_FILES} files at a time`);
  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_IMPORT_BYTES * 2) throw new Error("These files are too large together. Upload fewer pages at a time.");
  const prepared: { bytes: Buffer; ext: string }[] = [];
  for (const f of files) {
    const bytes = Buffer.from(await f.arrayBuffer());
    const type = sniffType(bytes, f.name);
    if (!type || !IMPORT_TYPES.has(type)) {
      throw new Error(`${f.name.slice(0, 80)} is not a PDF or a JPEG, PNG or WebP photo. On an iPhone, set Camera > Formats to "Most Compatible", or upload a screenshot.`);
    }
    prepared.push(type === "application/pdf" ? { bytes, ext: "pdf" } : await shrinkPhoto(bytes, type));
  }
  if (prepared.reduce((n, p) => n + p.bytes.length, 0) > MAX_IMPORT_BYTES) {
    throw new Error("These files are larger than 25 MB together. Upload fewer pages at a time.");
  }
  const dir = path.join(UPLOAD_DIR, randomUUID());
  fs.mkdirSync(dir, { recursive: true });
  prepared.forEach((p, i) => fs.writeFileSync(path.join(dir, `${String(i + 1).padStart(3, "0")}.${p.ext}`), p.bytes));
  const label = files.length === 1 ? files[0].name.slice(0, 200) : `${files.length} files (${files[0].name.slice(0, 120)}, ...)`;
  return { dir, label };
}

/**
 * Phone photos are often 4-12 MB and sideways. Turn them upright and scale them to
 * at most 2000 px, which keeps text readable and stays under the API's 5 MB image cap.
 */
async function shrinkPhoto(bytes: Buffer, type: string): Promise<{ bytes: Buffer; ext: string }> {
  try {
    const sharp = (await import("sharp")).default;
    const out = await sharp(bytes).rotate().resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true }).jpeg({ quality: 85 }).toBuffer();
    return { bytes: out, ext: "jpg" };
  } catch (e) {
    console.error("Photo resize failed; using the original", e);
    if (bytes.length > 5 * 1024 * 1024) throw new Error("A photo is larger than 5 MB and could not be resized. Take it at a lower resolution.");
    return { bytes, ext: type.split("/")[1].replace("jpeg", "jpg") };
  }
}

const MEDIA_BY_EXT: Record<string, string> = { pdf: "application/pdf", jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif" };

/** Read an import back for the AI: a folder of pages, or a single PDF (older imports). */
export function loadImportFiles(stored: string, name: string): SourceFile[] {
  if (fs.statSync(stored).isDirectory()) {
    return fs
      .readdirSync(stored)
      .sort()
      .map((f) => ({ mediaType: MEDIA_BY_EXT[path.extname(f).slice(1)] ?? "application/pdf", data: fs.readFileSync(path.join(stored, f)).toString("base64"), name: `${name} (${f})` }));
  }
  return [{ mediaType: "application/pdf", data: fs.readFileSync(stored).toString("base64"), name }];
}

/** Save a material for students. Returns where it is stored and its real type. */
export async function saveMaterialFile(file: File): Promise<{ stored: string; mime: string; size: number; filename: string }> {
  if (file.size > MAX_MATERIAL_BYTES) throw new Error("The file is larger than 25 MB. Split it, or make it smaller.");
  const bytes = Buffer.from(await file.arrayBuffer());
  const mime = sniffType(bytes, file.name);
  if (!mime) throw new Error("This kind of file isn't supported. Use PDF, a photo (JPEG, PNG, WebP), Word, PowerPoint, Excel, MP3 or MP4.");
  fs.mkdirSync(MATERIALS_DIR, { recursive: true });
  const stored = path.join(MATERIALS_DIR, randomUUID());
  fs.writeFileSync(stored, bytes);
  return { stored, mime, size: bytes.length, filename: file.name.replace(/[\r\n"\\]/g, "").slice(0, 200) || "file" };
}
