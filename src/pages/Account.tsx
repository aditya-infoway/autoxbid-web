import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { AuthFieldError } from "@/components/common/AuthFields";
import AuthLayout from "@/components/layout/AuthLayout";
import { emailSchema } from "@/lib/authValidation";

export default function Account() {
  const [email, setEmail] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const validation = emailSchema.safeParse(email);
  const error = attempted ? validation.error?.issues[0]?.message : undefined;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    if (!validation.success) {
      event.currentTarget.querySelector("input")?.focus();
      return;
    }
    setSubmitted(true);
  }

  return (
    <AuthLayout>
      <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><LogIn aria-hidden="true" className="size-5" /></span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-950">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Account access is currently a preview.</p>
      <form className="mt-5 grid gap-4" onSubmit={submit} noValidate>
        <div className="grid gap-1.5">
          <label htmlFor="login-email" className="text-sm font-semibold text-brand-950">Email address</label>
          <input
            id="login-email"
            name="email"
            required
            type="email"
            autoComplete="email"
            className="auth-input"
            placeholder="Enter your email address"
            value={email}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "login-email-error" : undefined}
            onChange={(event) => { setEmail(event.target.value); setSubmitted(false); }}
          />
          <AuthFieldError name="login-email" message={error} />
        </div>
        <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700">
          Preview login <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        {submitted && <p role="status" className="rounded-lg bg-brand-50 p-3 text-sm text-brand-950">Account services aren’t connected yet. Your email was not sent.</p>}
      </form>
      <Link to="/register" className="mt-5 inline-block text-sm font-bold text-brand-700 hover:underline">New to AutoBid? Register</Link>
    </AuthLayout>
  );
}
