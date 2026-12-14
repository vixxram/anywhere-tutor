"use client";
import { Button, Card } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Card className="mx-auto max-w-lg">
      <h1 className="text-lg font-semibold">Something went wrong</h1>
      <p className="mt-2 text-sm text-stone-600">{error.message || "Please try again."}</p>
      <Button className="mt-4" onClick={reset}>Try again</Button>
    </Card>
  );
}
