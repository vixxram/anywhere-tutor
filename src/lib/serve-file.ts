import "server-only";
import fs from "node:fs";
import { Readable } from "node:stream";

/** Sends a stored file, with byte ranges so sound and video can be skipped through. */
export function serveFile(req: Request, stored: string, mime: string, name = "file"): Response {
  if (!fs.existsSync(stored)) return new Response("Not found", { status: 404 });
  const size = fs.statSync(stored).size;
  const headers: Record<string, string> = {
    "Content-Type": mime, "Content-Disposition": `inline; filename="${encodeURIComponent(name)}"`, "Cache-Control": "private, max-age=3600",
    "X-Content-Type-Options": "nosniff", "Accept-Ranges": "bytes",
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    const start = Math.max(0, range[1] ? Number(range[1]) : size - Number(range[2]));
    const end = Math.min(range[1] && range[2] ? Number(range[2]) : size - 1, size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    return new Response(Readable.toWeb(fs.createReadStream(stored, { start, end })) as ReadableStream, {
      status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }
  return new Response(Readable.toWeb(fs.createReadStream(stored)) as ReadableStream, { headers: { ...headers, "Content-Length": String(size) } });
}
