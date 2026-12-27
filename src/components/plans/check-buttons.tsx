"use client";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui";

/** Confirm a transfer, or say that it was not found. Both ask first. */
export function CheckButtons({ yes, yesAsk, no, noAsk }: { yes: string; yesAsk: string; no: string; noAsk: string }) {
  const { pending } = useFormStatus();
  const ask = (text: string) => (e: React.MouseEvent) => { if (!window.confirm(text)) e.preventDefault(); };
  return (
    <span className="flex gap-2">
      <Button type="submit" name="do" value="confirm" disabled={pending} onClick={ask(yesAsk)}>{yes}</Button>
      <Button type="submit" name="do" value="missing" variant="secondary" disabled={pending} onClick={ask(noAsk)}>{no}</Button>
    </span>
  );
}
