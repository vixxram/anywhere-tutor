"use client";
import { useFormStatus } from "react-dom";
import { Button } from "./ui";

export function SubmitButton({ children, pending, variant, className }: { children: React.ReactNode; pending: string; variant?: "primary" | "secondary"; className?: string }) {
  const { pending: isPending } = useFormStatus();
  return (
    <Button type="submit" disabled={isPending} variant={variant} className={className}>
      {isPending ? pending : children}
    </Button>
  );
}

/** A small red text button for deleting, which asks first. */
export function DeleteButton({ children, ask }: { children: React.ReactNode; ask: string }) {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending} onClick={(e) => { if (!window.confirm(ask)) e.preventDefault(); }} className="min-h-9 text-sm font-medium text-red-700 underline disabled:opacity-50">{children}</button>;
}
