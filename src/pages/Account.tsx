import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LogIn, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { AuthFieldError } from "@/components/common/AuthFields";
import AuthLayout from "@/components/layout/AuthLayout";
import { emailSchema } from "@/lib/authValidation";
import { setBuyerToken } from "@/lib/buyerSession";
import { Post, getApiErrorMessage } from "../../ApiHelper";
import { toast } from "sonner";
import { LoadingSpinner } from "@/components/common/LoadingState";

interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  data: { buyerId: number; fullName: string };
}

export default function Account() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);

  const [step, setStep] = useState<"email" | "otp">("email");
  const [attempted, setAttempted] = useState(false);
  const [action, setAction] = useState<"send" | "resend" | "verify">();
  const loading = Boolean(action);

  // Timer states
  const [resendTimer, setResendTimer] = useState(0);
  const [expiryTimer, setExpiryTimer] = useState(0);

  const validation = emailSchema.safeParse(email);
  const emailError =
    attempted && step === "email"
      ? validation.error?.issues[0]?.message
      : undefined;

  // Countdown effect
  useEffect(() => {
   let interval: ReturnType<typeof setInterval> | undefined;
    if (step === "otp" && (resendTimer > 0 || expiryTimer > 0)) {
      interval = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
        setExpiryTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer, expiryTimer]);

  // 1. Send OTP (Initial & Resend)
  async function handleSendOtp(e?: FormEvent<HTMLFormElement>) {
    e?.preventDefault();
    if (loading) return;

    if (step === "email" && !validation.success) {
      setAttempted(true);
      e?.currentTarget.querySelector("input")?.focus();
      return;
    }

    setAction(step === "email" ? "send" : "resend");
    try {
      const formData = new FormData();
      formData.append("email", email);

      const response = await Post("website/buyer/send-login-email-otp", formData);
      const result = response.data as { success?: boolean; message?: string } | null;
      if (result?.success === false) {
        toast.error("Could not send the email code", { id: "buyer-login", description: result.message ?? "Please try again." });
        return;
      }

      toast.success("Email code sent", { id: "buyer-login", description: "Check your inbox for the six-digit code." });
      setOtp(["", "", "", "", "", ""]);
      setStep("otp");
      setAttempted(false);

      // Start timers: 30s for resend, 5m (300s) for expiry
      setResendTimer(30);
      setExpiryTimer(300);
    } catch (error: unknown) {
      toast.error("Could not send the email code", { id: "buyer-login", description: getApiErrorMessage(error) ?? "Please try again." });
    } finally {
      setAction(undefined);
    }
  }

  // 2. Verify OTP
  async function submitOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || expiryTimer === 0) return;

    const otpString = otp.join("");

    if (otpString.length !== 6) {
      toast.error("Enter the six-digit code", { id: "buyer-login" });
      return;
    }

    setAction("verify");
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("otp", otpString); // Send the joined string

      const response = await Post("website/buyer/verify-login", formData, true);
      const resData = response.data as LoginResponse;

      if (resData.success && resData.token) {
        setBuyerToken(resData.token);
        toast.success("Signed in", { id: "buyer-login", description: "Your buyer dashboard is ready." });
        navigate("/dashboard", { replace: true });
      } else {
        toast.error("Could not sign in", { id: "buyer-login", description: resData.message || "Check the code and try again." });
      }
    } catch (error: unknown) {
      toast.error("Could not verify the code", { id: "buyer-login", description: getApiErrorMessage(error) ?? "Check the code and try again." });
    } finally {
      setAction(undefined);
    }
  }

  // Format seconds into MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Handle typing in the boxes
  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    const value = element.value.replace(/\D/g, "");


    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1); // Take last char
    setOtp(newOtp);

    // Auto-focus next box
    if (value && element.nextSibling) {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  // Handle Backspace
  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = e.currentTarget.previousSibling as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
  };

  // Handle Paste (e.g., copying from email)
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pastedData) return;

    setOtp(Array.from({ length: 6 }, (_, index) => pastedData[index] ?? ""));

    // Focus the last filled box
    const inputs = e.currentTarget.parentElement?.querySelectorAll("input");
    if (inputs && inputs.length > 0) {
      const nextIndex = Math.min(pastedData.length, 5);
      (inputs[nextIndex] as HTMLInputElement).focus();
    }
  };

  return (
    <AuthLayout>
      <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700">
        <LogIn aria-hidden="true" className="size-5" />
      </span>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-brand-950">
        {step === "email" ? "Login" : "Verify OTP"}
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {step === "email"
          ? "Enter your registered email address to receive an OTP."
          : `Enter the 6-digit code sent to ${email}.`}
      </p>

      {step === "email" ? (
        <form className="mt-5 grid gap-4" onSubmit={handleSendOtp} noValidate aria-busy={loading}>
          <div className="grid gap-1.5">
            <label
              htmlFor="login-email"
              className="text-sm font-semibold text-brand-950"
            >
              Email address
            </label>
            <input
              id="login-email"
              name="email"
              required
              type="email"
              autoComplete="email"
              className="auth-input"
              placeholder="Enter your email address"
              value={email}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "login-email-error" : undefined}
              onChange={(event) => setEmail(event.target.value)}
              disabled={loading}
            />
            <AuthFieldError name="login-email" message={emailError} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {action === "send" ? "Sending code…" : "Get OTP"}
            {action === "send" ? <LoadingSpinner /> : <ArrowRight aria-hidden="true" className="size-4" />}
          </button>
        </form>
      ) : (
        <form className="mt-5 grid gap-4" onSubmit={submitOtp} noValidate aria-busy={loading}>
          <div className="grid gap-2">
            <label className="text-sm font-semibold text-brand-950">
              One-Time Password (OTP)
            </label>

            {/* 6-BOX OTP INPUT */}
            <div className="mt-2 grid grid-cols-6 gap-1.5 sm:max-w-sm sm:gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  aria-label={`Digit ${index + 1} of verification code`}
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(e.target, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  onPaste={handleOtpPaste}
                  className="h-12 w-full min-w-0 sm:h-14 text-center text-2xl font-bold text-brand-950 rounded-xl border border-slate-300 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none transition-all"
                  disabled={loading}
                  autoFocus={index === 0}
                />
              ))}
            </div>

            {/* Expiry Timer */}
            <div className="text-sm text-slate-500 mt-2">
              {expiryTimer > 0 ? (
                <span>
                  OTP expires in{" "}
                  <strong className="text-brand-700">
                    {formatTime(expiryTimer)}
                  </strong>
                </span>
              ) : (
                <span className="text-red-500 font-medium">OTP Expired</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || expiryTimer === 0 || otp.join("").length !== 6}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {action === "verify" ? "Verifying code…" : "Verify & Login"}
            {action === "verify" ? <LoadingSpinner /> : <CheckCircle aria-hidden="true" className="size-4" />}
          </button>

          <div className="flex items-center justify-between mt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => setStep("email")}
              className="text-sm text-brand-700 hover:underline"
            >
              Change Email
            </button>

            <button
              type="button"
              disabled={resendTimer > 0 || loading}
              onClick={() => handleSendOtp()}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline disabled:opacity-50 disabled:hover:no-underline"
            >
              {action === "resend" && <LoadingSpinner />}{action === "resend" ? "Resending code…" : resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
            </button>
          </div>
        </form>
      )}

      {step === "email" && (
        <Link
          to="/register"
          className="mt-5 inline-block text-sm font-bold text-brand-700 hover:underline"
        >
          New to AutoBid? Register
        </Link>
      )}
    </AuthLayout>
  );
}
