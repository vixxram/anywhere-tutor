"use client";
import { createContext, startTransition, useActionState, useContext, useRef } from "react";
import { Button } from "./ui";

export type ActionState = { error?: string; ok?: string } | null;
type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

const Pending = createContext(false);

/**
 * A form for a server action that returns a message. Unlike a plain form action it keeps
 * what was typed when the action answers with an error.
 */
export function ActionForm({ action, children, className = "", clear = false, confirm, label }: {
  action: Action; children: React.ReactNode; className?: string; label?: string;
  /** Empty the form after it worked. */
  clear?: boolean;
  /** Ask before sending. */
  confirm?: string;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, dispatch, pending] = useActionState<ActionState, FormData>(async (prev, fd) => {
    const next = await action(prev, fd);
    if (next?.ok && clear) ref.current?.reset();
    return next;
  }, null);
  return (
    <form
      ref={ref}
      aria-label={label}
      className={className}
      action={dispatch}
      onSubmit={(e) => {
        e.preventDefault();
        if (pending || (confirm && !window.confirm(confirm))) return;
        const submitter = (e.nativeEvent as SubmitEvent).submitter;
        const fd = new FormData(e.currentTarget, submitter);
        startTransition(() => dispatch(fd));
      }}
    >
      <Pending.Provider value={pending}>{children}</Pending.Provider>
      {state?.error && <p role="alert" className="col-span-full mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{state.error}</p>}
      {state?.ok && !pending && <p role="status" className="col-span-full mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{state.ok}</p>}
    </form>
  );
}

/** The submit button of an ActionForm. */
export function ActionButton({ children, pending = "Saving...", variant, className, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { pending?: string; variant?: "primary" | "secondary" }) {
  const busy = useContext(Pending);
  return <Button type="submit" {...rest} variant={variant} className={className} disabled={busy || rest.disabled}>{busy ? pending : children}</Button>;
}

/** A small text button that submits an ActionForm. */
export function ActionLink({ children, danger = false, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { danger?: boolean }) {
  const busy = useContext(Pending);
  return (
    <button type="submit" {...rest} disabled={busy} className={`text-sm font-medium underline disabled:opacity-50 ${danger ? "text-red-700" : "text-brand-700"}`}>{children}</button>
  );
}
