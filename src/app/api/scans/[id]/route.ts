import fs from "node:fs";
import type { NextRequest } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { getScan } from "@/lib/data";
import { canSeeScan } from "@/lib/scope";
import { pagePath, pdfPath } from "@/lib/scan-files";

// Serves a scan: ?page=N for one page image, otherwise the PDF (?download=1 to save it).
// Only the learner it belongs to and the staff it was shared with can open it.

export async function GET(req: NextRequest, ctx: RouteContext<"/api/scans/[id]">) {
  const id = Number((await ctx.params).id);
  const user = await currentUser();
  if (!user || !Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  if (missingConsents(user.id).length > 0) return new Response("Accept the updated policies first", { status: 403 });
  const s = canSeeScan(user, id) ? await getScan(id) : null;
  if (!s) return new Response("Not found", { status: 404 });

  const pageParam = req.nextUrl.searchParams.get("page");
  const base = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (pageParam !== null) {
    const n = Number(pageParam);
    if (!Number.isInteger(n) || n < 1 || n > s.page_count) return new Response("Not found", { status: 404 });
    const file = pagePath(s.pages_dir, n);
    if (!fs.existsSync(file)) return new Response("Not found", { status: 404 });
    return new Response(fs.readFileSync(file), { headers: { ...base, "Content-Type": "image/jpeg" } });
  }
  const file = pdfPath(s.pages_dir);
  if (!fs.existsSync(file)) return new Response("Not found", { status: 404 });
  const name = `${s.title.replace(/[^\w\- ]+/g, "").trim().slice(0, 100) || "scan"}.pdf`;
  const disposition = req.nextUrl.searchParams.get("download") === "1" ? "attachment" : "inline";
  return new Response(fs.readFileSync(file), {
    headers: { ...base, "Content-Type": "application/pdf", "Content-Disposition": `${disposition}; filename="${name}"` },
  });
}
