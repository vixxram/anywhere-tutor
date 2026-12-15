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
