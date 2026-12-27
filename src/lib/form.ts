// Reading and checking form fields in server actions.

export function intField(fd: FormData, key: string): number {
  const n = Number(fd.get(key));
  if (!Number.isInteger(n) || n <= 0) throw new Error(`Invalid ${key}`);
  return n;
}

/** A positive whole number, or null when the field is empty. */
export function optionalInt(fd: FormData, key: string): number | null {
  const v = String(fd.get(key) ?? "").trim();
  return v ? intField(fd, key) : null;
}

/** A whole number kept between two limits; `fallback` when it is missing. */
export function rangeField(fd: FormData, key: string, min: number, max: number, fallback: number): number {
  const raw = String(fd.get(key) ?? "").trim();
  const n = Math.round(Number(raw));
  if (!raw || !Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function textField(fd: FormData, key: string, max = 20000, label = key): string {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) throw new Error(`${label} is required`);
  if (v.length > max) throw new Error(`${label} is too long`);
  return v;
}

export function optionalText(fd: FormData, key: string, max = 5000): string {
  return String(fd.get(key) ?? "").trim().slice(0, max);
}

export function choice<T extends string>(fd: FormData, key: string, allowed: readonly T[]): T {
  const v = String(fd.get(key) ?? "") as T;
  if (!allowed.includes(v)) throw new Error(`Invalid ${key}`);
  return v;
}

export function dateField(fd: FormData, key: string): string {
  const v = String(fd.get(key) ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(`${v}T00:00:00Z`))) throw new Error("Choose a date");
  return v;
}

/** The message to show for an error thrown on purpose. */
export function errorText(e: unknown): string {
  return e instanceof Error && e.message ? e.message : "Something went wrong. Please try again.";
}
