"use client";
import Link from "next/link";
import { useActionState } from "react";
import { acceptUpdatedConsents, createResetLink, login, requestPasswordReset, resetPassword, signup, type FormState, type ResetLinkState } from "@/app/auth-actions";
import { FAMILY_SIGNUP } from "@/content/offer";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { SubmitButton } from "./submit-button";

const input = "mt-1.5 w-full rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-900 placeholder:text-ink-300";
const full = "w-full py-2.5";

function ErrorLine({ state }: { state: FormState }) {
  return state.error ? <p className="rounded bg-red-50 p-2 text-sm text-red-800" role="alert">{state.error}</p> : null;
}

function ConsentBoxes({ docs, family = false }: { docs: ("privacy" | "terms")[]; family?: boolean }) {
  return (
    <div className="space-y-2.5 rounded-lg border border-ink-100 bg-ink-50 p-3.5 text-[13px] leading-snug text-ink-600">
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
            <Link href="/legal/terms" target="_blank" className="text-indigo-700 underline">terms and conditions</Link>{family ? ". Course fees apply only to learners who enrol in a tutor's course." : ", including that the full course fee is payable in monthly instalments whether or not I attend."}
          </span>
        </label>
      )}
    </div>
  );
}

export function SignupForm({ homeSchool = false, acca = false, paper, submit = "Create account" }: { homeSchool?: boolean; /** The ACCA school: a student account with no course code. */ acca?: boolean; paper?: string; submit?: string }) {
  const [state, action] = useActionState<FormState, FormData>(signup, {});
  const v = state.values ?? {};
  const noCode = homeSchool || acca;
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      {homeSchool && <input type="hidden" name="account" value="home" />}
      {acca && <input type="hidden" name="account" value="acca" />}
      {acca && paper && <input type="hidden" name="paper" value={paper} />}
      <label className="block text-sm font-medium text-ink-700">Full name<input name="name" required defaultValue={v.name} className={input} autoComplete="name" /></label>
      <label className="block text-sm font-medium text-ink-700">Email<input name="email" type="email" required defaultValue={v.email} className={input} autoComplete="email" /></label>
      <label className="block text-sm font-medium text-ink-700">Password<input name="password" type="password" required minLength={10} className={input} autoComplete="new-password" /><span className="text-xs font-normal text-slate-500">At least 10 characters.</span></label>
      {!noCode && (
        <label className="block text-sm font-medium text-ink-700">Course or family code<input name="code" defaultValue={v.code} className={input} /><span className="text-xs font-normal text-slate-500">Students: your tutor gives you this code. Parents: enter your child&apos;s family code, or your partner&apos;s partner code. Tutors: enter your tutor invite code.</span></label>
      )}
      <ConsentBoxes docs={["privacy", "terms"]} family={noCode} />
      <SubmitButton pending="Creating account..." className={full}>{submit}</SubmitButton>
      <p className="text-center text-sm text-ink-500">Already have an account? <Link href="/login" className="font-semibold text-brand-700 hover:underline">Sign in</Link></p>
      {!noCode && (FAMILY_SIGNUP.open || ACCA_SIGNUP.open) && (
        <p className="text-center text-sm text-ink-500">
          {FAMILY_SIGNUP.open && <span className="block">Teaching your children at home? <Link href="/signup?as=home" className="font-semibold text-brand-700 hover:underline">Start a home school</Link></span>}
          {ACCA_SIGNUP.open && <span className="block">Studying for ACCA, CFA, PMP or another professional exam? <Link href="/signup?as=exams" className="font-semibold text-brand-700 hover:underline">Start practising</Link></span>}
        </p>
      )}
    </form>
  );
}

export function LoginForm() {
  const [state, action] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <label className="block text-sm font-medium text-ink-700">Email or username<input name="email" type="text" required defaultValue={state.values?.email} className={input} autoComplete="username" autoCapitalize="none" /></label>
      <label className="block text-sm font-medium text-ink-700">Password<input name="password" type="password" required className={input} autoComplete="current-password" /></label>
      <p className="-mt-1 text-right text-sm">
        <Link href="/forgot-password" className="font-medium text-brand-700 hover:underline">Forgot your password?</Link>
      </p>
      <SubmitButton pending="Signing in..." className={full}>Sign in</SubmitButton>
      <p className="border-t border-ink-100 pt-4 text-center text-sm text-ink-500">
        New student or parent? <Link href="/signup" className="font-semibold text-brand-700 hover:underline">Create an account</Link>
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
      <SubmitButton pending="Saving..." className={full}>Continue</SubmitButton>
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState<FormState, FormData>(requestPasswordReset, {});
  if (state.values?.done) {
    return (
      <p className="text-sm" role="status">
        Thanks. If that email has an account, you will get a link to choose a new password. It comes by email, or from your tutor or the NuLekol team.
      </p>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <label className="block text-sm font-medium text-ink-700">Email<input name="email" type="email" required className={input} autoComplete="email" /></label>
      <SubmitButton pending="Sending..." className={full}>Ask for a reset link</SubmitButton>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action] = useActionState<FormState, FormData>(resetPassword, {});
  return (
    <form action={action} className="space-y-4">
      <ErrorLine state={state} />
      <input type="hidden" name="token" value={token} />
      <label className="block text-sm font-medium text-ink-700">New password<input name="password" type="password" required minLength={10} className={input} autoComplete="new-password" /><span className="text-xs font-normal text-slate-500">At least 10 characters.</span></label>
      <label className="block text-sm font-medium text-ink-700">Type it again<input name="confirm" type="password" required minLength={10} className={input} autoComplete="new-password" /></label>
      <SubmitButton pending="Saving..." className={full}>Set new password</SubmitButton>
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
