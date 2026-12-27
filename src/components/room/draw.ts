import { BOARD, type Background, type Mark } from "@/content/room";

// Draws the board. The same code paints the screen, the recording and the PDF.

const pictures = new Map<string, HTMLImageElement>();

function picture(m: Mark, onLoad?: () => void): HTMLImageElement | null {
  let img = pictures.get(m.id);
  if (!img) {
    img = new Image();
    img.src = m.s!;
    pictures.set(m.id, img);
  }
  if (img.complete && img.naturalWidth) return img;
  if (onLoad) img.addEventListener("load", onLoad, { once: true });
  return null;
}

function background(c: CanvasRenderingContext2D, bg: Background) {
  c.fillStyle = "#fff";
  c.fillRect(0, 0, BOARD.w, BOARD.h);
  if (bg === "plain") return;
  const line = (x1: number, y1: number, x2: number, y2: number, colour: string, w = 1) => {
    c.strokeStyle = colour; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  };
  if (bg === "lines") for (let y = 80; y < BOARD.h; y += 60) line(0, y, BOARD.w, y, "#c7d7ea");
  if (bg === "grid" || bg === "axes") {
    for (let x = 0; x <= BOARD.w; x += 50) line(x, 0, x, BOARD.h, "#dfe7f0");
    for (let y = 0; y <= BOARD.h; y += 50) line(0, y, BOARD.w, y, "#dfe7f0");
  }
  if (bg === "axes") {
    const x0 = BOARD.w / 2, y0 = BOARD.h / 2;
    line(0, y0, BOARD.w, y0, "#475569", 3);
    line(x0, 0, x0, BOARD.h, "#475569", 3);
    c.fillStyle = "#475569";
    c.font = "20px sans-serif";
    c.textAlign = "center";
    for (let i = -15; i <= 15; i++) if (i) c.fillText(String(i), x0 + i * 50, y0 + 24);
    c.textAlign = "right";
    for (let i = -9; i <= 9; i++) if (i) c.fillText(String(i), x0 - 8, y0 - i * 50 + 7);
    c.textAlign = "left";
  }
  if (bg === "music") for (let top = 100; top + 80 < BOARD.h; top += 180) for (let i = 0; i < 5; i++) line(40, top + i * 20, BOARD.w - 40, top + i * 20, "#64748b");
}

export const TEXT_SIZE = 40;

export function drawMark(c: CanvasRenderingContext2D, m: Mark, onLoad?: () => void) {
  const p = m.p;
  c.save();
  c.strokeStyle = c.fillStyle = m.c ?? "#111827";
  c.lineWidth = m.w ?? 4;
  c.lineCap = c.lineJoin = "round";
  if (m.t === "pen" || m.t === "marker") {
    if (m.t === "marker") { c.globalAlpha = 0.35; c.lineWidth = (m.w ?? 4) * 5; }
    c.beginPath();
    c.moveTo(p[0], p[1]);
    if (p.length < 6) c.lineTo(p[2] ?? p[0] + 0.1, p[3] ?? p[1]);
    else {
      // Smooth curve through the middle of each pair of points.
      for (let i = 2; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
      c.lineTo(p[p.length - 2], p[p.length - 1]);
    }
    c.stroke();
  } else if (m.t === "line" || m.t === "arrow") {
    const [x1, y1, x2, y2] = p;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    if (m.t === "arrow") {
      const a = Math.atan2(y2 - y1, x2 - x1), n = 18 + (m.w ?? 4) * 2;
      for (const d of [-0.5, 0.5]) { c.moveTo(x2, y2); c.lineTo(x2 - n * Math.cos(a + d), y2 - n * Math.sin(a + d)); }
    }
    c.stroke();
  } else if (m.t === "rect") c.strokeRect(Math.min(p[0], p[2]), Math.min(p[1], p[3]), Math.abs(p[2] - p[0]), Math.abs(p[3] - p[1]));
  else if (m.t === "circle") {
    c.beginPath();
    c.ellipse((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, Math.abs(p[2] - p[0]) / 2, Math.abs(p[3] - p[1]) / 2, 0, 0, Math.PI * 2);
    c.stroke();
  } else if (m.t === "text") {
    c.font = `600 ${TEXT_SIZE}px system-ui, sans-serif`;
    c.textBaseline = "top";
    (m.s ?? "").split("\n").forEach((l, i) => c.fillText(l, p[0], p[1] + i * TEXT_SIZE * 1.25));
  } else if (m.t === "image") {
    const img = picture(m, onLoad);
    if (img) c.drawImage(img, p[0], p[1], p[2] - p[0], p[3] - p[1]);
  }
  c.restore();
}

export function drawBoard(c: CanvasRenderingContext2D, marks: Mark[], bg: Background, onLoad?: () => void) {
  background(c, bg);
  // Pictures lie under the ink, so a tutor can write on a worksheet.
  for (const m of marks) if (m.t === "image") drawMark(c, m, onLoad);
  for (const m of marks) if (m.t !== "image") drawMark(c, m);
}

/** Does this spot touch the mark? For the eraser. */
export function touches(m: Mark, x: number, y: number, r = 16): boolean {
  const p = m.p;
  const near = (x1: number, y1: number, x2: number, y2: number) => {
    const l = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    const t = l ? Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / l)) : 0;
    return Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1)) <= r + (m.w ?? 4) * (m.t === "marker" ? 2.5 : 0.5);
  };
  if (m.t === "text") {
    const lines = (m.s ?? "").split("\n");
    return x >= p[0] - r && y >= p[1] - r && x <= p[0] + Math.max(...lines.map((l) => l.length)) * TEXT_SIZE * 0.6 + r && y <= p[1] + lines.length * TEXT_SIZE * 1.25 + r;
  }
  if (m.t === "image") return false;
  if (m.t === "rect" || m.t === "circle") return near(p[0], p[1], p[2], p[1]) || near(p[2], p[1], p[2], p[3]) || near(p[2], p[3], p[0], p[3]) || near(p[0], p[3], p[0], p[1]);
  if (p.length < 4) return Math.hypot(x - p[0], y - p[1]) <= r + 4;
  for (let i = 0; i < p.length - 2; i += 2) if (near(p[i], p[i + 1], p[i + 2], p[i + 3])) return true;
  return false;
}

/** Each page as a JPEG, once its pictures have loaded. */
export async function pageImages(pages: { marks: Mark[]; bg: Background }[]): Promise<Blob[]> {
  const c = document.createElement("canvas");
  c.width = BOARD.w;
  c.height = BOARD.h;
  const x = c.getContext("2d")!;
  const out: Blob[] = [];
  for (const p of pages) {
    await Promise.all(p.marks.filter((m) => m.t === "image").map((m) => new Promise<void>((done) => { if (picture(m, () => done())) done(); setTimeout(done, 3000); })));
    drawBoard(x, p.marks, p.bg);
    const b = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
    if (b) out.push(b);
  }
  return out;
}

/** A small PDF with one picture on each page. Made here, so no extra library is needed. */
export async function pdfOf(images: Blob[]): Promise<Blob> {
  const enc = new TextEncoder();
  const parts: BlobPart[] = [];
  const at: number[] = [];
  let size = 0;
  const put = (d: string | ArrayBuffer) => { const b = typeof d === "string" ? enc.encode(d) : new Uint8Array(d); parts.push(b as BlobPart); size += b.length; };
  const [w, h] = [800, 500];
  put("%PDF-1.4\n");
  const obj = (n: number, body: () => void) => { at[n] = size; put(`${n} 0 obj\n`); body(); put("\nendobj\n"); };
  obj(1, () => put("<< /Type /Catalog /Pages 2 0 R >>"));
  obj(2, () => put(`<< /Type /Pages /Count ${images.length} /Kids [${images.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] >>`));
  for (let i = 0; i < images.length; i++) {
    const n = 3 + i * 3, data = await images[i].arrayBuffer(), draw = `q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
    obj(n, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /I ${n + 1} 0 R >> >> /Contents ${n + 2} 0 R >>`));
    obj(n + 1, () => { put(`<< /Type /XObject /Subtype /Image /Width ${BOARD.w} /Height ${BOARD.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${data.byteLength} >>\nstream\n`); put(data); put("\nendstream"); });
    obj(n + 2, () => put(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
  }
  const start = size, total = 3 + images.length * 3;
  put(`xref\n0 ${total}\n0000000000 65535 f \n${at.slice(1).map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);
  return new Blob(parts, { type: "application/pdf" });
}
