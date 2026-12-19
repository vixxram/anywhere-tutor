"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createScan } from "@/app/scan-actions";
import { SCAN_FILTERS, SCANNER_TEXT, type ScanFilter } from "@/content/scanner";

// A document scanner in the browser. Pages come from the live camera or from photos.
// Each page can be cropped by dragging four corners (the page is then straightened),
// turned, and cleaned up (shadows removed, paper whitened). On save every page is
// rendered to a JPEG and sent with the form fields; the server builds the PDF.

type Pt = [number, number]; // 0..1 of the source image
type Page = { id: number; src: HTMLCanvasElement; corners: Pt[]; rotation: number; filter: ScanFilter; thumb: string };

const FULL: Pt[] = [[0, 0], [1, 0], [1, 1], [0, 1]];
const SOURCE_MAX = 2400; // keep memory low on phones
const OUTPUT_MAX = 2000;
let nextId = 1;

// ---------- Image processing ----------

function toCanvas(img: CanvasImageSource, w: number, h: number): HTMLCanvasElement {
  const scale = Math.min(1, SOURCE_MAX / Math.max(w, h));
  const c = document.createElement("canvas");
  c.width = Math.round(w * scale);
  c.height = Math.round(h * scale);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c;
}

/** Solve the 8 homography terms mapping the unit square to the quad (dest -> source). */
function homography(q: Pt[]): number[] {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let g = 0, h = 0;
  if (dx3 !== 0 || dy3 !== 0) {
    const den = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    h = (dx1 * dy3 - dx3 * dy1) / den;
  }
  return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h];
}

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const isFull = (c: Pt[]) => c.every((p, i) => p[0] === FULL[i][0] && p[1] === FULL[i][1]);

/** Crop and straighten the page to a rectangle. */
function warp(src: HTMLCanvasElement, corners: Pt[], maxSide: number): HTMLCanvasElement {
  const W = src.width, H = src.height;
  const q = corners.map(([x, y]) => [x * W, y * H] as Pt);
  let w = (dist(q[0], q[1]) + dist(q[3], q[2])) / 2;
  let h = (dist(q[0], q[3]) + dist(q[1], q[2])) / 2;
  const scale = Math.min(1, maxSide / Math.max(w, h));
  w = Math.max(1, Math.round(w * scale));
  h = Math.max(1, Math.round(h * scale));
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const ctx = out.getContext("2d")!;
  if (isFull(corners)) {
    ctx.drawImage(src, 0, 0, w, h);
    return out;
  }
  const sd = src.getContext("2d")!.getImageData(0, 0, W, H).data;
  const od = ctx.createImageData(w, h);
  const [a, b, c, d, e, f, g, hh] = homography(q);
  for (let j = 0; j < h; j++) {
    const v = (j + 0.5) / h;
    for (let i = 0; i < w; i++) {
      const u = (i + 0.5) / w;
      const z = g * u + hh * v + 1;
      const x = Math.min(W - 1.001, Math.max(0, (a * u + b * v + c) / z));
      const y = Math.min(H - 1.001, Math.max(0, (d * u + e * v + f) / z));
      const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0;
      const p00 = (y0 * W + x0) * 4, p10 = p00 + 4, p01 = p00 + W * 4, p11 = p01 + 4;
      const o = (j * w + i) * 4;
      for (let k = 0; k < 3; k++) {
        od.data[o + k] = (sd[p00 + k] * (1 - fx) + sd[p10 + k] * fx) * (1 - fy) + (sd[p01 + k] * (1 - fx) + sd[p11 + k] * fx) * fy;
      }
      od.data[o + 3] = 255;
    }
  }
  ctx.putImageData(od, 0, 0);
  return out;
}

function rotate(src: HTMLCanvasElement, deg: number): HTMLCanvasElement {
  if (deg % 360 === 0) return src;
  const out = document.createElement("canvas");
  const side = deg % 180 !== 0;
  out.width = side ? src.height : src.width;
  out.height = side ? src.width : src.height;
  const ctx = out.getContext("2d")!;
  ctx.translate(out.width / 2, out.height / 2);
  ctx.rotate((deg * Math.PI) / 180);
  ctx.drawImage(src, -src.width / 2, -src.height / 2);
  return out;
}

/**
 * "Clean page": estimate the paper's lighting (a heavily blurred copy with the ink
 * removed) and divide it out, which whitens the paper and removes shadows. "Black and
 * white" then turns that into crisp grey-scale ink on white.
 */
function applyFilter(c: HTMLCanvasElement, filter: ScanFilter): HTMLCanvasElement {
  if (filter === "colour") return c;
  const w = c.width, h = c.height;
  const sw = Math.max(8, Math.round(w / 24)), sh = Math.max(8, Math.round(h / 24));
  const small = document.createElement("canvas");
  small.width = sw;
  small.height = sh;
  const sctx = small.getContext("2d")!;
  sctx.drawImage(c, 0, 0, sw, sh);
  // Take the brightest neighbour twice, so ink strokes don't darken the paper estimate.
  for (let pass = 0; pass < 2; pass++) {
    const src = sctx.getImageData(0, 0, sw, sh);
    const dst = sctx.createImageData(sw, sh);
    for (let y = 0; y < sh; y++)
      for (let x = 0; x < sw; x++)
        for (let k = 0; k < 3; k++) {
          let m = 0;
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              const xx = Math.min(sw - 1, Math.max(0, x + dx)), yy = Math.min(sh - 1, Math.max(0, y + dy));
              m = Math.max(m, src.data[(yy * sw + xx) * 4 + k]);
            }
          dst.data[(y * sw + x) * 4 + k] = m;
        }
      for (let i = 3; i < dst.data.length; i += 4) dst.data[i] = 255;
    sctx.putImageData(dst, 0, 0);
  }
  const bg = document.createElement("canvas");
  bg.width = w;
  bg.height = h;
  const bctx = bg.getContext("2d")!;
  bctx.imageSmoothingQuality = "high";
  bctx.filter = "blur(4px)";
  bctx.drawImage(small, 0, 0, w, h);
  const bd = bctx.getImageData(0, 0, w, h).data;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const octx = out.getContext("2d")!;
  octx.drawImage(c, 0, 0);
  const img = octx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = Math.min(255, (d[i] / Math.max(1, bd[i])) * 255);
    const g = Math.min(255, (d[i + 1] / Math.max(1, bd[i + 1])) * 255);
    const b = Math.min(255, (d[i + 2] / Math.max(1, bd[i + 2])) * 255);
    if (filter === "bw") {
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      const v = l > 215 ? 255 : l < 120 ? 0 : ((l - 120) / 95) * 255;
      d[i] = d[i + 1] = d[i + 2] = v;
    } else {
      // Stretch: paper to pure white, ink a little darker.
      const s = (x: number) => Math.max(0, Math.min(255, (x - 30) * (255 / 205)));
      d[i] = s(r);
      d[i + 1] = s(g);
      d[i + 2] = s(b);
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

/**
 * Find the page: the paper is usually the largest bright area. Split brightness with
 * Otsu's threshold on a small copy, keep the biggest bright region, and take its
 * four extreme points as corners. Returns null when no clear page stands out.
 */
function detectPage(src: HTMLCanvasElement): Pt[] | null {
  const w = 160, h = Math.max(1, Math.round((src.height / src.width) * 160));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(src, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  const lum = new Uint8Array(w * h);
  const hist = new Array(256).fill(0);
  for (let i = 0; i < w * h; i++) {
    lum[i] = (0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]) | 0;
    hist[lum[i]]++;
  }
  let sum = 0;
  for (let t = 0; t < 256; t++) sum += t * hist[t];
  let sumB = 0, wB = 0, best = 0, threshold = 128;
  for (let t = 0; t < 256; t++) {
    wB += hist[t];
    if (!wB) continue;
    const wF = w * h - wB;
    if (!wF) break;
    sumB += t * hist[t];
    const between = wB * wF * (sumB / wB - (sum - sumB) / wF) ** 2;
    if (between > best) {
      best = between;
      threshold = t;
    }
  }
  // Label bright regions; keep the largest.
  const label = new Int32Array(w * h);
  let bestLabel = 0, bestSize = 0, next = 0;
  const stack: number[] = [];
  for (let i = 0; i < w * h; i++) {
    if (label[i] || lum[i] <= threshold) continue;
    next++;
    let size = 0;
    label[i] = next;
    stack.push(i);
    while (stack.length) {
      const k = stack.pop()!;
      size++;
      const x = k % w, y = (k / w) | 0;
      for (const n of [x > 0 ? k - 1 : -1, x < w - 1 ? k + 1 : -1, y > 0 ? k - w : -1, y < h - 1 ? k + w : -1]) {
        if (n >= 0 && !label[n] && lum[n] > threshold) {
          label[n] = next;
          stack.push(n);
        }
      }
    }
    if (size > bestSize) {
      bestSize = size;
      bestLabel = next;
    }
  }
  const share = bestSize / (w * h);
  if (share < 0.15 || share > 0.95) return null;
  let tl = [0, 0, Infinity], tr = [0, 0, -Infinity], br = [0, 0, -Infinity], bl = [0, 0, Infinity];
  for (let i = 0; i < w * h; i++) {
    if (label[i] !== bestLabel) continue;
    const x = i % w, y = (i / w) | 0;
    if (x + y < tl[2]) tl = [x, y, x + y];
    if (x + y > br[2]) br = [x, y, x + y];
    if (x - y > tr[2]) tr = [x, y, x - y];
    if (x - y < bl[2]) bl = [x, y, x - y];
  }
  const corners = [tl, tr, br, bl].map(([x, y]) => [(x + 0.5) / w, (y + 0.5) / h] as Pt);
  // Reject shapes that are not page-like (e.g. a thin strip).
  if (dist(corners[0], corners[1]) < 0.2 || dist(corners[0], corners[3]) < 0.2) return null;
  return corners;
}

function render(p: Pick<Page, "src" | "corners" | "rotation" | "filter">, maxSide: number) {
  return applyFilter(rotate(warp(p.src, p.corners, maxSide), p.rotation), p.filter);
}

function thumbOf(p: Pick<Page, "src" | "corners" | "rotation" | "filter">) {
  return render(p, 420).toDataURL("image/jpeg", 0.7);
}

const toBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not prepare a page"))), "image/jpeg", 0.85));

async function loadFile(file: File): Promise<HTMLCanvasElement> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return toCanvas(img, img.naturalWidth, img.naturalHeight);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------- Components ----------

export function Scanner({ fields, submitLabel, maxPages = 30 }: { fields: React.ReactNode; submitLabel: string; maxPages?: number }) {
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [camera, setCamera] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const addCanvas = (src: HTMLCanvasElement) => {
    const base = { src, corners: detectPage(src) ?? FULL, rotation: 0, filter: "clean" as ScanFilter };
    const page: Page = { id: nextId++, ...base, thumb: thumbOf(base) };
    setPages((ps) => (ps.length >= maxPages ? ps : [...ps, page]));
  };

  const onFiles = async (files: FileList | null) => {
    if (!files) return;
    setError(null);
    setBusy("Reading photos...");
    for (const f of Array.from(files)) {
      try {
        addCanvas(await loadFile(f));
      } catch {
        setError(`${f.name} could not be opened. Use a JPEG or PNG photo.`);
      }
    }
    setBusy(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const update = (id: number, change: Partial<Page>) =>
    setPages((ps) => ps.map((p) => (p.id === id ? { ...p, ...change, thumb: thumbOf({ ...p, ...change }) } : p)));
  const move = (i: number, by: number) =>
    setPages((ps) => {
      const j = i + by;
      if (j < 0 || j >= ps.length) return ps;
      const next = [...ps];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pages.length === 0) {
      setError("Scan at least one page first.");
      return;
    }
    setError(null);
    const fd = new FormData(e.currentTarget);
    try {
      for (let i = 0; i < pages.length; i++) {
        setBusy(`Preparing page ${i + 1} of ${pages.length}...`);
        await new Promise((r) => setTimeout(r, 0)); // let the message paint
        fd.append("pages", new File([await toBlob(render(pages[i], OUTPUT_MAX))], `page-${i + 1}.jpg`, { type: "image/jpeg" }));
      }
      setBusy("Saving...");
      const res = await createScan(fd);
      if (res.error) throw new Error(res.error);
      router.push(res.href ?? "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The scan could not be saved. Please try again.");
      setBusy(null);
    }
  };

  const editPage = pages.find((p) => p.id === editing) ?? null;

  return (
    <form onSubmit={submit} className="space-y-6">
      <section className="rounded-xl border border-ink-100 bg-white p-5">
        <p className="text-sm text-ink-600">{SCANNER_TEXT.intro} {SCANNER_TEXT.maxPages(maxPages)}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setCamera(true)} disabled={pages.length >= maxPages} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50">
            {SCANNER_TEXT.camera}
          </button>
          <label className="cursor-pointer rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">
            {SCANNER_TEXT.pick}
            <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} />
          </label>
        </div>

        {pages.length > 0 && (
          <ol className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {pages.map((p, i) => (
              <li key={p.id} className="rounded-lg border border-ink-100 bg-ink-50 p-2">
                <button type="button" onClick={() => setEditing(p.id)} className="block w-full" aria-label={`Edit page ${i + 1}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.thumb} alt={`Page ${i + 1}`} className="mx-auto max-h-48 rounded bg-white shadow-sm" />
                </button>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="whitespace-nowrap font-semibold text-ink-700">{i + 1}</span>
                  <span className="flex gap-1">
                    <IconBtn label="Move earlier" onClick={() => move(i, -1)} disabled={i === 0}>←</IconBtn>
                    <IconBtn label="Move later" onClick={() => move(i, 1)} disabled={i === pages.length - 1}>→</IconBtn>
                    <IconBtn label="Turn" onClick={() => update(p.id, { rotation: (p.rotation + 90) % 360 })}>↻</IconBtn>
                    <IconBtn label="Remove page" onClick={() => setPages((ps) => ps.filter((x) => x.id !== p.id))}>✕</IconBtn>
                  </span>
                </div>
                <button type="button" onClick={() => setEditing(p.id)} className="mt-1 w-full text-left text-xs font-medium text-brand-700 underline">
                  Crop and clean up
                </button>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="rounded-xl border border-ink-100 bg-white p-5">{fields}</section>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <button type="submit" disabled={busy !== null || pages.length === 0} className="rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-50">
        {busy ?? `${submitLabel} (${pages.length} ${pages.length === 1 ? "page" : "pages"})`}
      </button>

      {camera && (
        <CameraView
          count={pages.length}
          max={maxPages}
          onCapture={addCanvas}
          onClose={() => setCamera(false)}
          onFail={() => {
            setCamera(false);
            setError(SCANNER_TEXT.noCamera);
          }}
        />
      )}
      {editPage && <PageEditor page={editPage} onChange={(c) => update(editPage.id, c)} onClose={() => setEditing(null)} />}
    </form>
  );
}

function IconBtn({ children, label, onClick, disabled }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} className="h-7 w-7 shrink-0 rounded border border-ink-200 bg-white text-ink-700 hover:bg-ink-100 disabled:opacity-30">
      {children}
    </button>
  );
}

function CameraView({ count, max, onCapture, onClose, onFail }: { count: number; max: number; onCapture: (c: HTMLCanvasElement) => void; onClose: () => void; onFail: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [flash, setFlash] = useState(false);
  const failRef = useRef(onFail);
  useEffect(() => {
    failRef.current = onFail;
  }, [onFail]);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let stopped = false;
    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("No camera");
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 2560 }, height: { ideal: 1440 } },
          audio: false,
        });
        if (stopped) return stream.getTracks().forEach((t) => t.stop());
        if (video.current) {
          video.current.srcObject = stream;
          await video.current.play();
        }
      } catch {
        if (!stopped) failRef.current();
      }
    })();
    return () => {
      stopped = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const capture = () => {
    const v = video.current;
    if (!v || !v.videoWidth || count >= max) return;
    onCapture(toCanvas(v, v.videoWidth, v.videoHeight));
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black" role="dialog" aria-label="Camera">
      <div className="relative flex-1 overflow-hidden">
        <video ref={video} playsInline muted className="h-full w-full object-contain" />
        <div className="pointer-events-none absolute inset-[6%] rounded-lg border-2 border-dashed border-white/70" />
        {flash && <div className="absolute inset-0 bg-white/70" />}
        <p className="absolute inset-x-0 top-3 text-center text-sm text-white/90">{SCANNER_TEXT.holdSteady}</p>
      </div>
      <div className="flex items-center justify-between gap-4 bg-black/90 px-6 py-4 text-white">
        <span className="w-24 text-sm">{count} / {max}</span>
        <button type="button" onClick={capture} disabled={count >= max} aria-label={SCANNER_TEXT.capture} className="h-16 w-16 rounded-full border-4 border-white bg-white/20 hover:bg-white/40 disabled:opacity-40" />
        <button type="button" onClick={onClose} className="w-24 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-ink-900">
          {SCANNER_TEXT.done}
        </button>
      </div>
    </div>
  );
}

function PageEditor({ page, onChange, onClose }: { page: Page; onChange: (c: Partial<Page>) => void; onClose: () => void }) {
  const [corners, setCorners] = useState<Pt[]>(isFull(page.corners) ? (detectPage(page.src) ?? [[0.04, 0.04], [0.96, 0.04], [0.96, 0.96], [0.04, 0.96]]) : page.corners);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const srcUrl = useState(() => page.src.toDataURL("image/jpeg", 0.8))[0];

  const pointer = (e: React.PointerEvent) => {
    if (drag.current === null || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    setCorners((cs) => cs.map((c, i) => (i === drag.current ? [x, y] : c)));
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-ink-900/95 text-white" role="dialog" aria-label="Edit page">
      <p className="px-4 pt-3 text-center text-sm">{SCANNER_TEXT.cropHelp}</p>
      <div className="flex flex-1 items-center justify-center overflow-hidden p-4">
        <div
          ref={box}
          className="relative touch-none select-none"
          style={{ aspectRatio: `${page.src.width} / ${page.src.height}`, maxHeight: "100%", maxWidth: "100%", height: page.src.height > page.src.width ? "100%" : "auto", width: page.src.height > page.src.width ? "auto" : "100%" }}
          onPointerMove={pointer}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={srcUrl} alt="" className="h-full w-full" draggable={false} />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1 1" preserveAspectRatio="none">
            <polygon points={corners.map((c) => c.join(",")).join(" ")} fill="rgba(17,101,92,0.18)" stroke="#5eead4" strokeWidth="0.006" />
          </svg>
          {corners.map((c, i) => (
            <span
              key={i}
              role="slider"
              aria-label={`Corner ${i + 1}`}
              aria-valuenow={Math.round(c[0] * 100)}
              tabIndex={0}
              onPointerDown={(e) => {
                drag.current = i;
                (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
              }}
              onPointerMove={pointer}
              onPointerUp={() => (drag.current = null)}
              className="absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-4 border-teal-300 bg-white/30"
              style={{ left: `${c[0] * 100}%`, top: `${c[1] * 100}%` }}
            />
          ))}
        </div>
      </div>
      <div className="space-y-3 bg-black/60 px-4 py-4">
        <div className="flex flex-wrap justify-center gap-2">
          {(Object.keys(SCAN_FILTERS) as ScanFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              title={SCAN_FILTERS[f].hint}
              onClick={() => onChange({ filter: f })}
              className={`rounded-full px-3 py-1.5 text-sm ${page.filter === f ? "bg-white font-semibold text-ink-900" : "border border-white/40"}`}
            >
              {SCAN_FILTERS[f].label}
            </button>
          ))}
          <button type="button" onClick={() => onChange({ rotation: (page.rotation + 90) % 360 })} className="rounded-full border border-white/40 px-3 py-1.5 text-sm">
            Turn ↻
          </button>
        </div>
        <div className="flex justify-center gap-2">
          <button type="button" onClick={() => { onChange({ corners: FULL }); onClose(); }} className="rounded-lg border border-white/40 px-4 py-2 text-sm">
            Use whole photo
          </button>
          <button type="button" onClick={() => { onChange({ corners }); onClose(); }} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink-900">
            Crop to corners
          </button>
        </div>
      </div>
    </div>
  );
}
