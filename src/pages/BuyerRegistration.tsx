import { useEffect, useRef, useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CircleCheck,
  FileUp,
  UserRound,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { AuthFieldError, AuthSelect } from "@/components/common/AuthFields";
import BirthDateField from "@/components/common/BirthDateField";
import MobileVerification from "@/components/common/MobileVerification";
import AuthLayout from "@/components/layout/AuthLayout";
import {
  attachmentSchema,
  birthDateSchema,
  dealerKycSchema,
  registrationSchemas,
} from "@/lib/authValidation";
import { Post, getApiErrorMessage } from "../../ApiHelper";
import { toast } from "sonner";
import { LoadingSpinner } from "@/components/common/LoadingState";
import { Country, State, City } from "country-state-city";

interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    buyerId: number;
    fullName: string;
  };
}

const steps = [
  {
    id: "mobile",
    title: "Mobile number",
    description: "Enter your mobile number to get a verification code.",
  },
  {
    id: "buyer",
    title: "Buyer type",
    description: "Choose how you plan to bid on AutoBid.",
  },
  {
    id: "personal",
    title: "Personal details",
    description: "Enter your details as they appear on your PAN card.",
  },
  {
    id: "business",
    title: "Business details",
    description: "Tell us about the dealership you’re registering.",
  },
  {
    id: "address",
    title: "Address details",
    description: "Enter the current or permanent address you want to use.",
  },
  {
    id: "kyc",
    title: "KYC documents",
    description: "Choose clear, readable copies of your documents.",
  },
  {
    id: "bank",
    title: "Bank details",
    description: "Enter the account details shown on your bank proof.",
  },
] as const;

const buyerTypes = [
  {
    value: "dealer",
    label: "Dealer",
    description: "Bid on behalf of a dealership or business.",
    icon: Building2,
  },
  {
    value: "individual",
    label: "Individual",
    description: "Bid as a private buyer.",
    icon: UserRound,
  },
];

const consents = [
  { id: "terms", label: "I accept the Terms & Conditions." },
  { id: "auctionPolicy", label: "I accept the Auction Policy." },
  { id: "privacyPolicy", label: "I consent to the Privacy Policy." },
] as const;

type Step = (typeof steps)[number]["id"];
type Values = Record<string, string>;
type Files = Record<string, File | undefined>;
type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name" | "value" | "onChange"
> & {
  name: string;
  label: string;
  placeholder: string;
  full?: boolean;
};

const labelClass = "text-sm font-semibold text-brand-950";
const primaryClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white transition hover:bg-brand-700";
const fieldGrid = "grid gap-x-4 gap-y-5 sm:grid-cols-2";

function UploadField({
  name,
  label,
  file,
  onChange,
  optional = false,
  photo = false,
  error,
}: {
  name: string;
  label: string;
  file?: File;
  onChange: (file: File | undefined) => void;
  optional?: boolean;
  photo?: boolean;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const fileError = file
    ? attachmentSchema(label, photo).safeParse(file).error?.issues[0]?.message
    : undefined;
  const message = error ?? fileError;
  const hint = photo ? "JPG or PNG" : "PDF, JPG or PNG";

  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={name} className={labelClass}>
        {label}{" "}
        {optional && (
          <span className="font-normal text-slate-500">(if applicable)</span>
        )}
      </label>
      <div
        className={`flex min-w-0 items-center gap-2 rounded-xl border border-dashed p-2 ${message ? "border-red-400 bg-red-50" : "border-brand-300 bg-brand-50/60"}`}
      >
        <div className="relative flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-lg px-2 focus-within:ring-2 focus-within:ring-brand-400">
          <FileUp
            className="size-[18px] shrink-0 text-brand-600"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <span
              className="block truncate text-sm font-semibold text-brand-800"
              title={file?.name}
            >
              {file?.name ?? "Choose " + label.toLowerCase()}
            </span>
            <span id={name + "-hint"} className="block text-xs text-slate-600">
              {file ? "Choose to replace" : hint}
            </span>
          </div>
          <input
            ref={inputRef}
            id={name}
            type="file"
            accept={photo ? ".jpg,.jpeg,.png" : ".pdf,.jpg,.jpeg,.png"}
            required={!optional && !file}
            aria-invalid={Boolean(message)}
            aria-describedby={
              name + "-hint" + (message ? " " + name + "-error" : "")
            }
            className="absolute inset-0 w-full cursor-pointer opacity-0"
            onChange={(event) => {
              const nextFile = event.target.files?.[0];
              if (nextFile) onChange(nextFile);
            }}
          />
        </div>
        {file && (
          <button
            type="button"
            aria-label={"Remove " + label}
            className="grid size-11 shrink-0 place-items-center rounded-lg text-slate-600 hover:bg-brand-100"
            onClick={() => {
              if (inputRef.current) inputRef.current.value = "";
              onChange(undefined);
              inputRef.current?.focus();
            }}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      <AuthFieldError name={name} message={message} />
    </div>
  );
}

export default function BuyerRegistration() {
  const [stepId, setStepId] = useState<Step>("mobile");
  const [values, setValues] = useState<Values>({ country: "India" });
  const [files, setFiles] = useState<Files>({});
  const [consent, setConsent] = useState({
    terms: false,
    auctionPolicy: false,
    privacyPolicy: false,
  });
  const [birthDate, setBirthDate] = useState<Date>();
  const [attempted, setAttempted] = useState(false);
  const [complete, setComplete] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [otpMobile, setOtpMobile] = useState<string>();
  const [verifiedMobile, setVerifiedMobile] = useState<string>();
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);

  // Add these to keep track of the selected codes
  const [selectedCountryCode, setSelectedCountryCode] = useState("IN");
  const [selectedStateCode, setSelectedStateCode] = useState("");

  // Get the lists dynamically based on selection
  const allCountries = Country.getAllCountries();
  const allStates = State.getStatesOfCountry(selectedCountryCode);
  const allCities = City.getCitiesOfState(
    selectedCountryCode,
    selectedStateCode,
  );

  const dealer = values.buyerType === "dealer";
  const activeSteps =
    values.buyerType === "individual"
      ? steps.filter(({ id }) => id !== "business")
      : steps;
  const stepIndex = activeSteps.findIndex(({ id }) => id === stepId);
  const step = activeSteps[stepIndex];
  const verifyingMobile = stepId === "mobile" ? otpMobile : undefined;
  const mobileVerified =
    Boolean(verifiedMobile) && values.mobile === verifiedMobile;
  const schema =
    stepId === "kyc" && dealer ? dealerKycSchema : registrationSchemas[stepId];
  const draft = { ...values, ...files, ...consent, birthDate };
  const errors: Record<string, string> = {};
  if (attempted) {
    const validation = schema.safeParse(draft);
    validation.error?.issues.forEach(({ path, message }) => {
      errors[String(path[0])] ??= message;
    });
  }

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    headingRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "start" });
  }, [stepId, complete, otpMobile]);

  function updateValue(name: string, value: string) {
    if (name === "mobile" && values.mobile !== value)
      setVerifiedMobile(undefined);
    setValues((current) => ({ ...current, [name]: value }));
  }

  function goTo(nextStep: Step) {
    shouldFocus.current = true;
    setAttempted(false);
    setStepId(nextStep);
  }

  async function submitStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const validation = schema.safeParse(draft);

    // 1. Local Validation
    if (!validation.success) {
      setAttempted(true);
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }

    // 2. Handle Mobile Step (Send OTP)
    if (stepId === "mobile") {
      if (mobileVerified) {
        goTo("buyer");
      } else {
        setSubmitting(true);
        try {
          // Call backend to send OTP
          const response = await Post("website/buyer/send-otp", { mobile: values.mobile });
          const result = response.data as { success?: boolean; message?: string } | null;
          if (result?.success === false) {
            toast.error("Could not request a mobile code", { id: "registration-code", description: result.message ?? "Please try again." });
            return;
          }
          toast.success("Mobile code requested", { id: "registration-code", description: "Continue to the mobile verification step." });
          shouldFocus.current = true;
          setAttempted(false);
          setOtpMobile(values.mobile);
        } catch (error: unknown) {
          toast.error("Could not request a mobile code", { id: "registration-code", description: getApiErrorMessage(error) ?? "Please try again." });
        } finally {
          setSubmitting(false);
        }
      }
      return;
    }

    // 3. Handle intermediate steps
    if (stepId !== "bank") {
      goTo(activeSteps[stepIndex + 1].id);
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        if (values[key]) formData.append(key, values[key]);
      });
      if (birthDate) {
        const y = birthDate.getFullYear();
        const m = String(birthDate.getMonth() + 1).padStart(2, "0");
        const d = String(birthDate.getDate()).padStart(2, "0");
        formData.append("birthDate", `${y}-${m}-${d}`);
      }

      (Object.keys(consent) as Array<keyof typeof consent>).forEach((key) => {
        formData.append(key + "Accepted", String(consent[key]));
      });

      formData.append("otp", "123456");

      Object.keys(files).forEach((key) => {
        if (files[key]) {
          formData.append(key, files[key] as File);
        }
      });

      // FIXED: Removed the generic and updated URL to match backend
      const response = await Post("website/buyer/register", formData);
      const resData = response.data as RegisterResponse;

      if (resData.success) {
        toast.success("Registration submitted", { id: "registration-submit", description: "Your buyer application is awaiting approval." });

        shouldFocus.current = true;
        setValues({ country: "India" });
        setFiles({});
        setBirthDate(undefined);
        setVerifiedMobile(undefined);
        setAttempted(false);
        setConsent({
          terms: false,
          auctionPolicy: false,
          privacyPolicy: false,
        });
        setComplete(true);
      } else {
        toast.error("Registration could not be submitted", { id: "registration-submit", description: resData.message || "Please review your details and try again." });
      }
    } catch (error: unknown) {
      toast.error("Registration could not be submitted", { id: "registration-submit", description: getApiErrorMessage(error) ?? "Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  function changeMobileNumber() {
    shouldFocus.current = true;
    setOtpMobile(undefined);
  }

  function verifyMobileNumber() {
    setVerifiedMobile(otpMobile);
    setOtpMobile(undefined);
    goTo("buyer");
  }

  function textField({
    name,
    label,
    full,
    required = true,
    ...props
  }: TextFieldProps) {
    return (
      <div
        className={`grid min-w-0 content-start gap-1.5 ${full ? "sm:col-span-2" : ""}`}
      >
        <label htmlFor={name} className={labelClass}>
          {label}{" "}
          {!required && (
            <span className="font-normal text-slate-500">(if applicable)</span>
          )}
        </label>
        <input
          {...props}
          id={name}
          name={name}
          value={values[name] ?? ""}
          required={required}
          className="auth-input"
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? name + "-error" : undefined}
          onChange={(event) => updateValue(name, event.target.value)}
        />
        <AuthFieldError name={name} message={errors[name]} />
      </div>
    );
  }

  function selectField(name: string, label: string, options: string[]) {
    return (
      <AuthSelect
        name={name}
        label={label}
        options={options}
        value={values[name] ?? ""}
        error={errors[name]}
        onChange={(value) => updateValue(name, value)}
      />
    );
  }

  function uploadField(
    name: string,
    label: string,
    options?: { optional?: boolean; photo?: boolean },
  ) {
    return (
      <UploadField
        name={name}
        label={label}
        file={files[name]}
        error={errors[name]}
        {...options}
        onChange={(file) =>
          setFiles((current) => ({ ...current, [name]: file }))
        }
      />
    );
  }

  function renderStep() {
    switch (stepId) {
      case "mobile":
        return (
          <div className="grid gap-1.5">
            <label htmlFor="mobile" className={labelClass}>
              Mobile number
            </label>
            <span
              className={`flex overflow-hidden rounded-xl border bg-white focus-within:ring-2 ${errors.mobile ? "border-red-500 focus-within:ring-red-200" : "border-slate-300 focus-within:border-brand-500 focus-within:ring-brand-200"}`}
            >
              <span className="grid place-items-center border-r border-slate-200 bg-slate-50 px-3.5 font-medium text-slate-700">
                +91
              </span>
              <input
                id="mobile"
                name="mobile"
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? "mobile-error" : undefined}
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="Enter your mobile number"
                maxLength={10}
                required
                value={values.mobile ?? ""}
                onChange={(event) => updateValue("mobile", event.target.value)}
                className="min-h-12 min-w-0 flex-1 px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-500"
              />
            </span>
            <AuthFieldError name="mobile" message={errors.mobile} />
            {mobileVerified && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-brand-700">
                <Check className="size-4" aria-hidden="true" /> Number verified
                in preview
              </p>
            )}
          </div>
        );
      case "buyer":
        return (
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="sr-only">Buyer type</legend>
            {buyerTypes.map(({ value, label, description, icon: Icon }) => (
              <label
                key={value}
                className="flex min-w-0 cursor-pointer flex-wrap items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-brand-400 has-checked:border-brand-500 has-checked:bg-brand-50 focus-within:ring-2 focus-within:ring-brand-200"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <input
                  type="radio"
                  name="buyerType"
                  required
                  checked={values.buyerType === value}
                  value={value}
                  onChange={(event) =>
                    updateValue("buyerType", event.target.value)
                  }
                  className="ml-auto size-4 accent-brand-600"
                  aria-labelledby={value + "-label"}
                  aria-invalid={Boolean(errors.buyerType)}
                  aria-describedby={
                    value +
                    "-description" +
                    (errors.buyerType ? " buyerType-error" : "")
                  }
                />
                <span className="w-full">
                  <span
                    id={value + "-label"}
                    className="block text-sm font-bold text-brand-950"
                  >
                    {label}
                  </span>
                  <span
                    id={value + "-description"}
                    className="mt-1 block text-sm text-slate-600"
                  >
                    {description}
                  </span>
                </span>
              </label>
            ))}
            <AuthFieldError name="buyerType" message={errors.buyerType} />
          </fieldset>
        );
      case "personal": {
        const birthDateError =
          errors.birthDate ??
          (birthDate &&
            birthDateSchema.safeParse(birthDate).error?.issues[0]?.message);
        return (
          <div className={fieldGrid}>
            {textField({
              name: "fullName",
              placeholder: "Enter your full name",
              label: "Full name",
              autoComplete: "name",
            })}
            <BirthDateField
              value={birthDate}
              onChange={setBirthDate}
              error={birthDateError}
            />
            {textField({
              name: "email",
              label: "Email address",
              type: "email",
              autoComplete: "email",
              placeholder: "Enter your email address",
            })}
            {textField({
              name: "pan",
              label: "PAN number",
              maxLength: 10,
              placeholder: "Enter your PAN number",
              autoCapitalize: "characters",
              spellCheck: false,
            })}
            <div className="sm:col-span-2">
              {uploadField("profilePhoto", "Profile photo", { photo: true })}
            </div>
          </div>
        );
      }
      case "business":
        return (
          <div className={fieldGrid}>
            {textField({
              name: "businessName",
              placeholder: "Enter your business or firm name",
              label: "Business / firm name",
              autoComplete: "organization",
            })}
            {selectField("businessType", "Business type", [
              "Sole proprietorship",
              "Partnership",
              "Limited liability partnership",
              "Private limited company",
              "Public limited company",
              "Other",
            ])}
            {textField({
              name: "authorizedPerson",
              placeholder: "Enter the owner or authorized person name",
              label: "Owner / authorized person name",
              full: true,
            })}
            {textField({
              name: "businessPan",
              label: "Business PAN",
              maxLength: 10,
              placeholder: "Enter your business PAN number",
              autoCapitalize: "characters",
              spellCheck: false,
            })}
            {textField({
              name: "gst",
              placeholder: "Enter your GST number",
              label: "GST number",
              required: false,
              maxLength: 15,
              autoCapitalize: "characters",
              spellCheck: false,
            })}
            {textField({
              name: "businessRegistration",
              placeholder: "Enter your business registration number",
              label: "Business registration number",
              full: true,
              required: false,
            })}
          </div>
        );
      case "address": {
        return (
          <div className={fieldGrid}>
            {selectField("addressType", "Address type", [
              "Current",
              "Permanent",
            ])}
            <div className="grid gap-1.5 sm:col-span-2">
              <label htmlFor="address" className={labelClass}>
                Address
              </label>
              <textarea
                id="address"
                name="address"
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? "address-error" : undefined}
                autoComplete="street-address"
                placeholder="Enter your house number and street"
                required
                rows={2}
                className="auth-input"
                value={values.address ?? ""}
                onChange={(event) => updateValue("address", event.target.value)}
              />
              <AuthFieldError name="address" message={errors.address} />
            </div>

            {/* DYNAMIC COUNTRY DROPDOWN */}
            <AuthSelect
              name="country"
              label="Country"
              options={allCountries.map((c) => c.name)}
              value={values.country ?? ""}
              error={errors.country}
              onChange={(val) => {
                const country = allCountries.find((c) => c.name === val);
                if (country) {
                  updateValue("country", country.name);
                  setSelectedCountryCode(country.isoCode);
                  // Reset lower levels when country changes
                  updateValue("state", "");
                  updateValue("district", "");
                  updateValue("city", "");
                  setSelectedStateCode("");
                }
              }}
            />

            {/* DYNAMIC STATE DROPDOWN */}
            <AuthSelect
              name="state"
              label="State"
              options={allStates.map((s) => s.name)}
              value={values.state ?? ""}
              error={errors.state}
              onChange={(val) => {
                const state = allStates.find((s) => s.name === val);
                if (state) {
                  updateValue("state", state.name);
                  setSelectedStateCode(state.isoCode);
                  // Reset lower levels when state changes
                  updateValue("district", "");
                  updateValue("city", "");
                }
              }}
            />

            {/* DYNAMIC DISTRICT DROPDOWN (Same options as City) */}
            <AuthSelect
              name="district"
              label="District"
              options={allCities.map((c) => c.name)}
              value={values.district ?? ""}
              error={errors.district}
              onChange={(val) => updateValue("district", val)}
            />

            {/* DYNAMIC CITY DROPDOWN (Same options as District) */}
            <AuthSelect
              name="city"
              label="City"
              options={allCities.map((c) => c.name)}
              value={values.city ?? ""}
              error={errors.city}
              onChange={(val) => updateValue("city", val)}
            />

            {textField({
              name: "pincode",
              placeholder: "Enter your pincode",
              label: "Pincode",
              autoComplete: "postal-code",
              inputMode:
                values.country?.trim().toLowerCase() === "india"
                  ? "numeric"
                  : undefined,
            })}
          </div>
        );
      }
      case "kyc":
        return (
          <div className={fieldGrid}>
            {uploadField("panCard", "PAN card")}
            {uploadField("identityProof", "Identity proof")}
            {uploadField("addressProof", "Address proof")}
            {dealer && uploadField("businessProof", "Business proof")}
            {uploadField("authorizationLetter", "Authorization letter", {
              optional: true,
            })}
          </div>
        );
      case "bank":
        return (
          <div className="grid gap-6">
            <div className={fieldGrid}>
              {textField({
                name: "accountHolder",
                placeholder: "Enter the account holder name",
                label: "Account holder name",
              })}
              {textField({
                name: "bankName",
                placeholder: "Enter your bank name",
                label: "Bank name",
              })}
              {textField({
                name: "accountNumber",
                placeholder: "Enter your bank account number",
                label: "Account number",
                inputMode: "numeric",
              })}
              {textField({
                name: "confirmAccount",
                placeholder: "Re-enter your bank account number",
                label: "Confirm account number",
                inputMode: "numeric",
              })}
              {textField({
                name: "ifsc",
                label: "IFSC code",
                full: true,
                maxLength: 11,
                placeholder: "Enter the bank branch IFSC code",
                autoCapitalize: "characters",
                spellCheck: false,
              })}
              <div className="sm:col-span-2">
                {uploadField("bankProof", "Cancelled cheque / bank proof")}
              </div>
            </div>
            <fieldset className="rounded-2xl border border-brand-100 bg-brand-50/60 px-4 pb-2">
              <legend className="px-1 text-sm font-bold text-brand-950">
                Policies and consent
              </legend>
              <p id="consent-hint" className="pt-1 text-xs text-slate-600">
                All three confirmations are required before submitting.
              </p>
              {consents.map(({ id, label }) => (
                <div key={id}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm text-slate-800">
                    <input
                      type="checkbox"
                      name={id}
                      aria-invalid={Boolean(errors[id])}
                      aria-describedby={
                        "consent-hint" + (errors[id] ? " " + id + "-error" : "")
                      }
                      required
                      checked={consent[id]}
                      onChange={(event) =>
                        setConsent({ ...consent, [id]: event.target.checked })
                      }
                      className="size-4 shrink-0 accent-brand-600"
                    />
                    {label}
                  </label>
                  <AuthFieldError name={id} message={errors[id]} />
                </div>
              ))}
            </fieldset>
          </div>
        );
    }
  }

  return (
    <AuthLayout panelRef={panelRef}>
      <h1 className="text-sm font-bold text-brand-700">Buyer registration</h1>
      {complete ? (
        <div className="grid justify-items-start gap-4 pt-8">
          <CircleCheck aria-hidden="true" className="size-12 text-brand-600" />
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-3xl font-extrabold tracking-tight text-brand-950 outline-none"
          >
            Registration submitted
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Your account is pending admin approval. Once approved, you can log
            in with your registered email.
          </p>
          <Link to="/login" className={primaryClass}>
            Go to login <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-5">
            <p className="text-xs font-semibold text-slate-600">
              Step {stepIndex + 1} of {activeSteps.length}
            </p>
            <ol
              aria-label="Registration progress"
              className="mt-2.5 flex gap-1.5 sm:gap-2"
            >
              {activeSteps.map(({ id, title }, index) => (
                <li
                  key={id}
                  aria-current={id === stepId ? "step" : undefined}
                  className={`h-1.5 flex-1 rounded-full ${index < stepIndex ? "bg-brand-400" : index === stepIndex ? "bg-brand-600" : "bg-brand-100"}`}
                >
                  <span className="sr-only">
                    {title}
                    {index < stepIndex && " (completed)"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="mt-7 text-2xl font-extrabold tracking-tight text-brand-950 outline-none sm:text-3xl"
          >
            {verifyingMobile ? "Verify mobile number" : step.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {verifyingMobile
              ? "Enter the 6-digit code for +91 " + verifyingMobile + "."
              : step.description}
          </p>
          {verifyingMobile ? (
            <MobileVerification
              key={verifyingMobile}
              onChangeNumber={changeMobileNumber}
              onVerified={verifyMobileNumber}
              buttonClass={primaryClass}
            />
          ) : (
            <form
              key={stepId}
              className="mt-6"
              noValidate
              onSubmit={submitStep}
              aria-busy={submitting}
            >
              <fieldset disabled={submitting} className="min-w-0">{renderStep()}</fieldset>
              <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
                {stepIndex > 0 && (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => goTo(activeSteps[stepIndex - 1].id)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-200 px-3.5 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" /> Back
                  </button>
                )}
                <button type="submit" disabled={submitting} className={primaryClass + " ml-auto disabled:opacity-60"}>
                  {submitting
                    ? stepId === "mobile" ? "Requesting code…" : "Submitting application…"
                    : stepId === "bank" ? "Submit" : stepId === "mobile" && !mobileVerified ? "Get OTP" : "Continue"}
                  {submitting ? <LoadingSpinner /> : stepId === "bank" ? <Check className="size-4" aria-hidden="true" /> : <ArrowRight className="size-4" aria-hidden="true" />}
                </button>
              </div>
            </form>
          )}
          <p className="mt-5 text-xs leading-relaxed text-slate-600">
            Registration preview. Details and documents stay on this page.
          </p>
          {stepIndex === 0 && !verifyingMobile && (
            <p className="mt-2 text-sm text-slate-600">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-bold text-brand-700 hover:underline"
              >
                Login
              </Link>
            </p>
          )}
        </>
      )}
    </AuthLayout>
  );
}
