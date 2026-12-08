import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AuthFieldError } from "@/components/common/AuthFields";
import { verificationCodeSchema } from "@/lib/authValidation";

const expiryMs = 5 * 60_000;
const resendDelayMs = 30_000;
const maxAttempts = 5;

function createChallenge(previousCode?: string) {
  const issuedAt = Date.now();
  const random = crypto.getRandomValues(new Uint32Array(1))[0];
  const code = String(100_000 + random % 900_000);
  return {
    code: code === previousCode ? String(100_000 + (random + 1) % 900_000) : code,
    issuedAt,
    expiresAt: issuedAt + expiryMs,
    resendAt: issuedAt + resendDelayMs,
  };
}

export default function MobileVerification({ onChangeNumber, onVerified, buttonClass }: {
  onChangeNumber: () => void;
  onVerified: () => void;
  buttonClass: string;
}) {
  const [challenge, setChallenge] = useState(createChallenge);
  const [now, setNow] = useState(challenge.issuedAt);
  const [otp, setOtp] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [error, setError] = useState<string>();
  const inputRef = useRef<HTMLInputElement>(null);
  const secondsToResend = Math.max(0, Math.ceil((challenge.resendAt - now) / 1_000));
  const expired = now >= challenge.expiresAt;
  const locked = expired || failedAttempts >= maxAttempts;
  const message = expired ? "This code has expired. Request a new one." : error;

  useEffect(() => {
    function updateClock() {
      const time = Date.now();
      setNow(time);
      if (time >= challenge.expiresAt) window.clearInterval(timer);
    }
    const timer = window.setInterval(updateClock, 1_000);
    return () => window.clearInterval(timer);
  }, [challenge.expiresAt]);

  function resend() {
    if (Date.now() < challenge.resendAt) return;
    const nextChallenge = createChallenge(challenge.code);
    setChallenge(nextChallenge);
    setNow(nextChallenge.issuedAt);
    setOtp("");
    setFailedAttempts(0);
    setError(undefined);
    // Wait until React re-enables the input after an expired or locked challenge.
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Date.now() >= challenge.expiresAt) {
      setNow(Date.now());
      return;
    }
    if (failedAttempts >= maxAttempts) return;

    const parsed = verificationCodeSchema.safeParse(otp);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      inputRef.current?.focus();
      return;
    }
    if (parsed.data !== challenge.code) {
      const attempts = failedAttempts + 1;
      setFailedAttempts(attempts);
      setError(attempts >= maxAttempts ? "Too many incorrect attempts. Request a new code." : "That code is incorrect. Try again.");
      if (attempts < maxAttempts) inputRef.current?.focus();
      return;
    }

    onVerified();
  }

  return (
    <form noValidate onSubmit={verify} className="mt-6">
      <p id="otp-preview" role="status" className="rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm leading-relaxed text-brand-950">
        Preview only. No SMS is sent. Use <strong className="select-all tracking-wider">{challenge.code}</strong> to test verification.
      </p>
      <div className="mt-5 grid gap-1.5">
        <label htmlFor="mobileOtp" className="text-sm font-semibold text-brand-950">Verification code</label>
        <input
          ref={inputRef}
          id="mobileOtp"
          name="mobileOtp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter the 6-digit code"
          maxLength={6}
          required
          disabled={locked}
          value={otp}
          aria-invalid={Boolean(message)}
          aria-describedby={"otp-preview" + (message ? " mobileOtp-error" : "")}
          className="auth-input disabled:bg-slate-50 disabled:text-slate-500"
          onChange={(event) => {
            setOtp(event.target.value.replace(/[^0-9]/g, ""));
            setError(undefined);
          }}
        />
        <AuthFieldError name="mobileOtp" message={message} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 text-sm">
        <button type="button" onClick={resend} disabled={secondsToResend > 0} className="min-h-11 font-bold text-brand-700 enabled:hover:underline disabled:text-slate-600">
          {secondsToResend > 0 ? "Resend code in " + secondsToResend + "s" : "Resend code"}
        </button>
        <span className="text-xs text-slate-600">The code expires in 5 minutes.</span>
      </div>
      <div className="mt-4 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 min-[380px]:flex-row min-[380px]:items-center">
        <button type="button" onClick={onChangeNumber} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-200 px-3 text-sm font-bold text-brand-700 hover:bg-brand-50">
          <ArrowLeft className="size-4" aria-hidden="true" /> Change number
        </button>
        <button type="submit" disabled={locked} className={buttonClass + " min-[380px]:ml-auto disabled:cursor-default disabled:opacity-50"}>
          Verify OTP <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
