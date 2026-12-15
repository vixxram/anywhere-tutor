"use client";

export function PrintButton() {
  return (
    <button onClick={() => window.print()} className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold hover:bg-indigo-50">
      Print or save as PDF
    </button>
  );
}
