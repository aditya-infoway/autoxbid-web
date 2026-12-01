import { useState } from "react";
import { ArrowRight, LogIn, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Account({ register = false }: { register?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const Icon = register ? UserPlus : LogIn;

  return (
    <section className="bg-brand-50 py-12 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-md rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon aria-hidden="true" className="size-5" /></span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-950">{register ? "Register" : "Login"}</h1>
          <p className="mt-2 text-sm text-slate-600">Account access is currently a preview.</p>
          <form className="mt-5 grid gap-4" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
            <label className="grid gap-1.5 text-sm font-semibold text-brand-950">
              Email address
              <input required type="email" autoComplete="email" className="min-h-11 rounded-lg border border-slate-300 px-3 font-normal" placeholder="you@example.com" />
            </label>
            <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 font-bold text-white hover:bg-brand-700">
              {register ? "Preview registration" : "Preview login"} <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            {submitted && <p role="status" className="rounded-lg bg-brand-50 p-3 text-sm text-brand-950">Account services aren’t connected yet. Your email was not sent.</p>}
          </form>
          <Link to={register ? "/login" : "/register"} className="mt-5 inline-block text-sm font-bold text-brand-700 hover:underline">{register ? "Already have an account? Login" : "New to AutoBid? Register"}</Link>
        </div>
      </div>
    </section>
  );
}
