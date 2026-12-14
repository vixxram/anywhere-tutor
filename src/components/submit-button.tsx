"use client";
import { useFormStatus } from "react-dom";
import { Button } from "./ui";

export function SubmitButton({ children, pending, variant }: { children: React.ReactNode; pending: string; variant?: "primary" | "secondary" }) {
  const { pending: isPending } = useFormStatus();
  return (
    <Button type="submit" disabled={isPending} variant={variant}>
      {isPending ? pending : children}
    </Button>
  );
}
