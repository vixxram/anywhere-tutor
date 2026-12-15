"use client";
import Link from "next/link";
import { useActionState } from "react";
import { acceptUpdatedConsents, createResetLink, login, requestPasswordReset, resetPassword, signup, type FormState, type ResetLinkState } from "@/app/auth-actions";
import { SubmitButton } from "./submit-button";

const input = "mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm";

function ErrorLine({ state }: { state: FormState }) {
  return state.error ? <p className="rounded bg-red-50 p-2 text-sm text-red-800" role="alert">{state.error}</p> : null;
}

function ConsentBoxes({ docs }: { docs: ("privacy" | "terms")[] }) {
  return (
    <div className="space-y-2 rounded-lg bg-slate-50 p-3 text-sm">
      {docs.includes("privacy") && (
        <label className="flex gap-2">
          <input type="checkbox" name="accept_privacy" required className="mt-1" />
          <span>
            I have read and accept the{" "}
            <Link href="/legal/privacy" target="_blank" className="text-indigo-700 underline">privacy policy</Link>, including how my answers are processed and transferred outside Mauritius.
          </span>
        </label>
      )}
      {docs.includes("terms") && (
        <label className="flex gap-2">
          <input type="checkbox" name="accept_terms" required className="mt-1" />
          <span>
            I accept the{" "}
            <Link href="/legal/terms" target="_blank" className="text-indigo-700 underline">terms and conditions</Link>, including that the full course fee is payable in monthly instalments whether or not I attend.
          </span>
        </label>
      )}
    </div>
  );
}

export function SignupForm() {
  const [state, action] = useActionState<FormState, FormData>(signup, {});
  const v = state.values ?? {};
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <label className="block text-sm font-medium">Full name<input name="name" required defaultValue={v.name} className={input} autoComplete="name" /></label>
      <label className="block text-sm font-medium">Email<input name="email" type="email" required defaultValue={v.email} className={input} autoComplete="email" /></label>
      <label className="block text-sm font-medium">Password<input name="password" type="password" required minLength={10} className={input} autoComplete="new-password" /><span className="text-xs font-normal text-slate-500">At least 10 characters.</span></label>
      <label className="block text-sm font-medium">Course code<input name="code" defaultValue={v.code} className={input} /><span className="text-xs font-normal text-slate-500">Students: your tutor gives you this code. Tutors: enter your tutor invite code.</span></label>
      <ConsentBoxes docs={["privacy", "terms"]} />
      <SubmitButton pending="Creating account...">Create account</SubmitButton>
      <p className="text-sm text-slate-600">Already have an account? <Link href="/login" className="text-indigo-700 underline">Sign in</Link></p>
    </form>
  );
}

export function LoginForm() {
  const [state, action] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <label className="block text-sm font-medium">Email<input name="email" type="email" required defaultValue={state.values?.email} className={input} autoComplete="email" /></label>
      <label className="block text-sm font-medium">Password<input name="password" type="password" required className={input} autoComplete="current-password" /></label>
      <SubmitButton pending="Signing in...">Sign in</SubmitButton>
      <p className="text-sm text-slate-600">
        <Link href="/forgot-password" className="text-indigo-700 underline">Forgot your password?</Link> · New student?{" "}
        <Link href="/signup" className="text-indigo-700 underline">Create an account</Link>
      </p>
    </form>
  );
}

export function ConsentForm({ docs }: { docs: ("privacy" | "terms")[] }) {
  const [state, action] = useActionState<FormState, FormData>(acceptUpdatedConsents, {});
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <ConsentBoxes docs={docs} />
      <SubmitButton pending="Saving...">Continue</SubmitButton>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(requestPasswordReset, {});
  if (state.values?.done) {
    return (
      <p className="text-sm" role="status">
        Thanks. If that email has an account, your tutor will see your request and send you a link to choose a new password, usually on WhatsApp.
      </p>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <label className="block text-sm font-medium">Email<input name="email" type="email" required className={input} autoComplete="email" /></label>
      <SubmitButton pending="Sending...">Ask for a reset link</SubmitButton>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState<FormState, FormData>(resetPassword, {});
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <input type="hidden" name="token" value={token} />
      <label className="block text-sm font-medium">New password<input name="password" type="password" required minLength={10} className={input} autoComplete="new-password" /><span className="text-xs font-normal text-slate-500">At least 10 characters.</span></label>
      <label className="block text-sm font-medium">Type it again<input name="confirm" type="password" required minLength={10} className={input} autoComplete="new-password" /></label>
      <SubmitButton pending="Saving...">Set new password</SubmitButton>
    </form>
  );
}

/** Tutor: create a one-time reset link for a student and copy it. */
export function ResetLinkButton({ userId, requested }: { userId: number; requested: boolean }) {
  const [state, action] = useActionState<ResetLinkState, FormData>(createResetLink, {});
  if (state.link) {
    return (
      <div className="space-y-1">
        <input readOnly value={state.link} onFocus={(e) => e.currentTarget.select()} className="w-64 rounded border border-slate-300 px-2 py-1 font-mono text-xs" aria-label={`Reset link for ${state.name}`} />
        <p className="text-xs text-slate-500">Send this to {state.name}. It works once, for 24 hours.</p>
      </div>
    );
  }
  return (
    <form action={action}>
      <input type="hidden" name="user_id" value={userId} />
      {state.error && <p className="text-xs text-red-700">{state.error}</p>}
      <button className={`text-xs underline ${requested ? "font-semibold text-amber-800" : "text-indigo-700"}`}>
        {requested ? "Reset requested: make link" : "Password reset link"}
      </button>
    </form>
  );
}
