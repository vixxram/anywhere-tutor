import "server-only";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { UPLOAD_DIR, sniffType } from "./uploads";
import type { SourceFile } from "./ai";

// Scanned pages: the browser straightens and cleans each page and sends it as a
// JPEG. Here each page is checked, turned upright, capped at 2000 px and saved as
// 001.jpg, 002.jpg, ... next to scan.pdf, which holds every page in order.

const SCANS_DIR = path.join(UPLOAD_DIR, "scans");
export const MAX_SCAN_PAGES = 30;
const MAX_PAGE_BYTES = 8 * 1024 * 1024;
const PAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

type Page = { bytes: Buffer; width: number; height: number; channels: number };

async function preparePage(file: File): Promise<Page> {
  if (file.size > MAX_PAGE_BYTES) throw new Error("A page is larger than 8 MB. Take the photo at a lower resolution.");
  const raw = Buffer.from(await file.arrayBuffer());
  const type = sniffType(raw, file.name);
  if (!type || !PAGE_TYPES.has(type)) {
    throw new Error('A page is not a JPEG, PNG or WebP photo. On an iPhone, set Camera > Formats to "Most Compatible".');
  }
  const sharp = (await import("sharp")).default;
  const { data, info } = await sharp(raw)
    .rotate()
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .flatten({ background: "#ffffff" })
    .toColourspace("srgb")
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
  return { bytes: data, width: info.width, height: info.height, channels: info.channels };
}

/** Save the pages of one scan and build its PDF. Pages are in upload order. */
export async function saveScanPages(files: File[]): Promise<{ dir: string; pages: number; pdfBytes: number }> {
  if (files.length === 0) throw new Error("Scan at least one page");
  if (files.length > MAX_SCAN_PAGES) throw new Error(`A scan can have at most ${MAX_SCAN_PAGES} pages`);
  const pages: Page[] = [];
  for (const f of files) pages.push(await preparePage(f));
  const dir = path.join(SCANS_DIR, randomUUID());
  fs.mkdirSync(dir, { recursive: true });
  pages.forEach((p, i) => fs.writeFileSync(pagePath(dir, i + 1), p.bytes));
  const pdf = jpegsToPdf(pages);
  fs.writeFileSync(path.join(dir, "scan.pdf"), pdf);
  return { dir, pages: pages.length, pdfBytes: pdf.length };
}

export const pagePath = (dir: string, n: number) => path.join(dir, `${String(n).padStart(3, "0")}.jpg`);
export const pdfPath = (dir: string) => path.join(dir, "scan.pdf");

export function removeScanFiles(dir: string) {
  // Only ever delete inside the scans folder.
  if (path.resolve(dir).startsWith(path.resolve(SCANS_DIR) + path.sep)) fs.rmSync(dir, { recursive: true, force: true });
}

/** The pages as images for the marking request, in order. */
export function loadScanPages(dir: string, count: number): SourceFile[] {
  return Array.from({ length: count }, (_, i) => ({
    mediaType: "image/jpeg",
    data: fs.readFileSync(pagePath(dir, i + 1)).toString("base64"),
    name: `Page ${i + 1}`,
  }));
}

/**
 * A minimal PDF with one JPEG per page (JPEG is embedded as-is with DCTDecode).
 * Each page is A4 wide (595 pt), and as tall as the photo's proportions need.
 */
export function jpegsToPdf(pages: Page[]): Buffer {
  const parts: Buffer[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (b: Buffer | string) => {
    const buf = typeof b === "string" ? Buffer.from(b, "latin1") : b;
    parts.push(buf);
    length += buf.length;
  };
  const obj = (n: number, body: (Buffer | string)[]) => {
    offsets[n] = length;
    push(`${n} 0 obj\n`);
    body.forEach(push);
    push("\nendobj\n");
  };
  push("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n");
  // Objects: 1 catalog, 2 page tree, then per page: page, image, content stream.
  const pageIds = pages.map((_, i) => 3 + i * 3);
  obj(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
  obj(2, [`<< /Type /Pages /Count ${pages.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`]);
  pages.forEach((p, i) => {
    const pageId = pageIds[i];
    const w = 595;
    const h = Math.round((p.height / p.width) * w * 100) / 100;
    const content = `q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`;
    obj(pageId, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${pageId + 1} 0 R >> >> /Contents ${pageId + 2} 0 R >>`]);
    obj(pageId + 1, [
      `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace ${p.channels === 1 ? "/DeviceGray" : "/DeviceRGB"} /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`,
      p.bytes,
      "\nendstream",
    ]);
    obj(pageId + 2, [`<< /Length ${content.length} >>\nstream\n${content}\nendstream`]);
  });
  const count = 3 + pages.length * 3;
  const xref = length;
  push(`xref\n0 ${count}\n0000000000 65535 f \n`);
  for (let n = 1; n < count; n++) push(`${String(offsets[n]).padStart(10, "0")} 00000 n \n`);
  push(`trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return Buffer.concat(parts);
}
