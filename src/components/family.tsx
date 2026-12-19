import { SubmitButton } from "./submit-button";
import { linkChild } from "@/app/actions";
import { FAMILY_TEXT } from "@/content/family";

/** A parent enters a child's family code. */
export function AddChildForm() {
  return (
    <form action={linkChild} className="flex flex-wrap items-end gap-3">
      <label className="text-sm font-medium">Family code
        <input name="code" required maxLength={40} autoComplete="off" className="mt-1 block w-48 rounded-lg border border-ink-200 p-2 font-mono text-sm uppercase tracking-widest" />
      </label>
      <SubmitButton pending="Adding...">{FAMILY_TEXT.addChild}</SubmitButton>
    </form>
  );
}
