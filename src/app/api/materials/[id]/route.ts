import fs from "node:fs";
import { Readable } from "node:stream";
import type { NextRequest } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { getMaterial } from "@/lib/data";
import { canAccess, studentCanOpenMaterial } from "@/lib/scope";

// Serves a material's file. Students get only published materials of their own
// courses and classroom. View-only files are sent inline and never as a download;
// this stops the easy "Save" route, though nothing can stop a screenshot.

export async function GET(req: NextRequest, ctx: RouteContext<"/api/materials/[id]">) {
  const id = Number((await ctx.params).id);
  const user = await currentUser();
  if (!user || !Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  if (missingConsents(user.id).length > 0) return new Response("Accept the updated policies first", { status: 403 });
  const allowed = user.role === "student" ? studentCanOpenMaterial(user.id, id) : canAccess(user, { materialId: id });
  const m = allowed ? await getMaterial(id) : null;
  if (!m || !fs.existsSync(m.stored_path)) return new Response("Not found", { status: 404 });

  const wantsDownload = req.nextUrl.searchParams.get("download") === "1";
  const isStaff = user.role !== "student";
  if (wantsDownload && m.access !== "download" && !isStaff) return new Response("This file is view-only", { status: 403 });

  const disposition = wantsDownload ? "attachment" : "inline";
  const headers: Record<string, string> = {
    "Content-Type": m.mime,
    "Content-Disposition": `${disposition}; filename="${encodeURIComponent(m.filename)}"; filename*=UTF-8''${encodeURIComponent(m.filename)}`,
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Accept-Ranges": "bytes",
  };

  // Byte ranges, so audio and video can be skipped through.
  const size = fs.statSync(m.stored_path).size;
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : size - Number(range[2]);
    let end = range[1] && range[2] ? Number(range[2]) : size - 1;
    start = Math.max(0, start);
    end = Math.min(end, size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const stream = Readable.toWeb(fs.createReadStream(m.stored_path, { start, end })) as ReadableStream;
    return new Response(stream, { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) } });
  }
  const stream = Readable.toWeb(fs.createReadStream(m.stored_path)) as ReadableStream;
  return new Response(stream, { headers: { ...headers, "Content-Length": String(size) } });
}
