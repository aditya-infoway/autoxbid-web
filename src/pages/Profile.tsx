import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  ArrowRight,
  Building2,
  Camera,
  ChevronDown,
  CreditCard,
  FileText,
  IdCard,
  LifeBuoy,
  LockKeyhole,
  Hash,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Tag,
  LogIn,
  LogOut,
  Pencil,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { accountSections, buyerSectionPath } from "@/lib/buyerSections";
import {
  getBuyerToken,
  setBuyerToken,
  useBuyerToken,
} from "@/lib/buyerSession";
import { Get, Post, getApiErrorMessage, getImageUrl } from "../../ApiHelper";
import { toast } from "sonner";
import { LoadingState } from "@/components/common/LoadingState";

interface BuyerProfile {
  buyerId: number;
  fullName?: string;
  email?: string;
  mobile?: string;
  buyerType?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  profilePhoto?: string | null;
  businessName?: string;
  businessType?: string;
  gst?: string;
  accountNumber?: string;
  ifsc?: string;
  bankName?: string;
  accountHolder?: string;
}

type ProfileResult = { token: string; profile: BuyerProfile | null };

const panelClass =
  "min-w-0 rounded-2xl border border-brand-100 bg-white shadow-sm";
const primaryClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700";
const outlineClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-4 text-sm font-bold text-brand-800 hover:bg-brand-50";

function InfoRow({
  icon: Icon,
  title,
  description,
  tone,
  initiallyOpen,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  tone: string;
  initiallyOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={initiallyOpen} className="group rounded-xl border border-slate-200 bg-white open:border-brand-200">
      <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-3 hover:bg-brand-50/60 focus-visible:outline-offset-[-3px] group-open:rounded-b-none group-open:bg-brand-50/45 [&::-webkit-details-marker]:hidden sm:px-4">
        <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone}`}>
          <Icon aria-hidden="true" className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold text-brand-950">
            {title}
          </span>
          <span className="mt-0.5 block text-xs text-slate-600">
            {description}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-slate-500 transition group-open:rotate-180"
        />
      </summary>
      {children}
    </details>
  );
}

function DetailsList({ fields }: { fields: [string, string | undefined, LucideIcon][] }) {
  return (
    <dl className="grid gap-2 border-t border-brand-100 px-3 py-3 min-[36rem]:grid-cols-2 sm:gap-3 sm:p-4">
      {fields.map(([label, value, Icon]) => (
        <div key={label} className="flex min-w-0 items-start gap-2.5 rounded-xl border border-brand-100 bg-brand-50/35 px-3 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-800"><Icon aria-hidden="true" className="size-4" /></span>
          <div className="min-w-0">
            <dt className="text-xs font-semibold text-slate-600">{label}</dt>
            <dd className="mt-1 text-sm leading-snug font-bold wrap-anywhere text-brand-950">{value || "Not provided"}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const { hash } = useLocation();
  const section = accountSections.find(
    ({ id }) => id === search.get("section"),
  );
  const token = useBuyerToken();
  const [result, setResult] = useState<ProfileResult>();
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [editingToken, setEditingToken] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const profile = result?.token === token ? result?.profile : undefined;
  const editing = Boolean(token && token === editingToken && profile);

  useEffect(() => {
    if (!token) return;
    let current = true;

    async function fetchProfile(activeToken: string) {
      try {
        const response = await Get("website/buyer/profile");
        const body = response.data as {
          success?: boolean;
          data?: BuyerProfile;
        } | null;
        if (current)
          setResult({
            token: activeToken,
            profile: body?.success ? (body.data ?? null) : null,
          });
      } catch {
        if (current) setResult({ token: activeToken, profile: null });
      }
    }

    void fetchProfile(token);
    return () => {
      current = false;
    };
  }, [token, loadAttempt]);

  useEffect(() => {
    if (section && hash === "#account-section") {
      const heading = document.getElementById("section-heading");
      heading?.focus({ preventScroll: true });
      document.getElementById("account-section")?.scrollIntoView();
    }
  }, [section, hash]);

  function signOut() {
    setBuyerToken(null);
    setResult(undefined);
    setEditingToken(null);
    toast.success("Signed out", { id: "buyer-session" });
    navigate("/login", { replace: true });
  }

  async function uploadPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!token || !file || uploading) return;
    if (file.type && !file.type.startsWith("image/")) {
      setUploadError("Choose an image file.");
      return;
    }

    setUploading(true);
    setUploadError("");
    try {
      const data = new FormData();
      data.append("profilePhoto", file);
      const response = await Post("website/buyer/update-photo", data);
      const body = response.data as {
        success?: boolean;
        profilePhoto?: string;
        message?: string;
      } | null;
      if (token !== getBuyerToken()) return;
      if (!body?.success) {
        toast.error("Could not update the photo", {
          id: "profile-photo",
          description: body?.message ?? "Please try again.",
        });
        return;
      }

      const photo = body.profilePhoto;
      if (photo) {
        setResult((previous) =>
          previous?.token === token && previous.profile
            ? { token, profile: { ...previous.profile, profilePhoto: photo } }
            : previous,
        );
      } else {
        setLoadAttempt((count) => count + 1);
      }
      toast.success("Profile photo updated", { id: "profile-photo" });
      setEditingToken(null);
    } catch (error: unknown) {
      if (token === getBuyerToken())
        toast.error("Could not update the photo", {
          id: "profile-photo",
          description: getApiErrorMessage(error) ?? "Please try again.",
        });
    } finally {
      setUploading(false);
    }
  }

  const name = profile?.fullName?.trim();
  const initials = name
    ?.split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const mobileNumber = profile?.mobile ? String(profile.mobile).trim() : "";
  const mobile = mobileNumber
    ? mobileNumber.startsWith("+")
      ? mobileNumber
      : `+91 ${mobileNumber}`
    : undefined;
  const address = [
    profile?.address,
    profile?.city,
    profile?.state,
    profile?.pincode,
  ]
    .filter(Boolean)
    .join(", ");
  const dealer = profile?.buyerType?.toLowerCase() === "dealer";
  const accountEnding = profile?.accountNumber
    ? String(profile.accountNumber).slice(-4)
    : undefined;
  const completeness = [
    Boolean(name),
    Boolean(profile?.email && mobile),
    Boolean(
      profile?.address && profile.city && profile.state && profile.pincode,
    ),
    Boolean(profile?.bankName && accountEnding && profile.ifsc),
    Boolean(profile?.profilePhoto),
    ...(dealer ? [Boolean(profile?.businessName && profile.businessType)] : []),
  ];
  const progress = Math.round(
    (completeness.filter(Boolean).length / completeness.length) * 100,
  );

  return (
    <>
      <section
        className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm sm:rounded-3xl"
        aria-labelledby="profile-heading"
      >
        <div className="bg-linear-to-br from-brand-950 to-brand-700 px-4 pt-5 pb-6 text-white sm:px-7 sm:py-8">
          <h1
            id="profile-heading"
            className="text-lg font-extrabold sm:text-xl"
          >
            My profile
          </h1>
          <div className="mt-5 flex items-center gap-4 sm:gap-6">
            <div className="shrink-0">
              <div
                role={profile ? "progressbar" : undefined}
                aria-label={profile ? "Profile completion" : undefined}
                aria-valuenow={profile ? progress : undefined}
                className="grid size-20 place-items-center rounded-full p-1.5 sm:size-24"
                style={{
                  background: `conic-gradient(#8cb3ff ${progress}%, #ffffff29 0)`,
                }}
              >
                <span className="relative grid size-full place-items-center overflow-hidden rounded-full bg-brand-800 text-xl font-extrabold">
                  {initials || (
                    <UserRound aria-hidden="true" className="size-8" />
                  )}
                  {profile?.profilePhoto && (
                    <img
                      key={profile.profilePhoto}
                      src={getImageUrl(profile.profilePhoto)}
                      alt=""
                      className="absolute inset-0 size-full object-cover"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                      }}
                    />
                  )}
                </span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-xl font-extrabold wrap-anywhere sm:text-3xl">
                {name || "Buyer account"}
              </p>
              {(mobile || profile?.email) && (
                <p className="mt-1 text-sm wrap-anywhere text-blue-100">
                  {mobile || profile?.email}
                </p>
              )}
              {profile && (
                <p className="mt-2 text-xs font-semibold text-blue-100">
                  <span className="text-white">{progress}% complete</span>
                  {profile.buyerType && (
                    <>
                      {" "}
                      · <span className="capitalize">{profile.buyerType}</span>
                    </>
                  )}
                </p>
              )}
              {!token && (
                <p className="mt-1 text-sm text-blue-100">
                  Sign in to view your buyer details.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 p-4 sm:p-6">
          {profile && (
            <button
              type="button"
              className={primaryClass}
              onClick={() => {
                setUploadError("");
                setEditingToken(token);
              }}
            >
              <Pencil aria-hidden="true" className="size-4" /> Edit profile
            </button>
          )}
          {!token && (
            <Link to="/login" className={primaryClass}>
              <LogIn aria-hidden="true" className="size-4" /> Sign in
            </Link>
          )}
          {profile && (
            <Link to={buyerSectionPath("documents")} className={outlineClass}>
              <ShieldCheck aria-hidden="true" className="size-4" /> Verification
            </Link>
          )}
        </div>
        {token && profile === undefined && (
          <div className="px-4 pb-5 sm:px-6">
            <LoadingState label="Loading profile…" />
          </div>
        )}
        {token && profile === null && (
          <div className="px-4 pb-5 sm:px-6">
            <p role="alert" className="text-sm text-red-700">
              Your profile could not be loaded.
            </p>
            <button
              type="button"
              className="mt-1 min-h-11 text-sm font-bold text-brand-700 hover:underline"
              onClick={() => {
                setResult(undefined);
                setLoadAttempt((count) => count + 1);
              }}
            >
              Try again
            </button>
          </div>
        )}
      </section>

      <div className="mt-5 grid gap-5 empty:hidden sm:mt-6">
        {profile && !section && (
          <section className={panelClass} aria-labelledby="details-heading">
            <h2
              id="details-heading"
              className="flex items-center gap-3 border-b border-brand-100 px-4 py-4 text-base font-extrabold text-brand-950 sm:px-6"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-800"><IdCard aria-hidden="true" className="size-5" /></span>
              Account details
            </h2>
            <div className="grid gap-3 bg-brand-50/35 p-3 sm:p-5">
              <InfoRow
                icon={UserRound}
                title="Personal information"
                description="Name, contact details and address"
                tone="bg-brand-100 text-brand-800"
                initiallyOpen
              >
                <DetailsList
                  fields={[
                    ["Full name", profile.fullName, UserRound],
                    ["Email", profile.email, Mail],
                    ["Mobile", mobile, Phone],
                    ["Address", address, MapPin],
                  ]}
                />
              </InfoRow>
              {dealer && (
                <InfoRow
                  icon={Building2}
                  title="Business details"
                  description="Company details for your dealer account"
                  tone="bg-indigo-100 text-indigo-800"
                >
                  <DetailsList
                    fields={[
                      ["Business name", profile.businessName, Building2],
                      ["Business type", profile.businessType, Tag],
                      ["GST number", profile.gst, FileText],
                    ]}
                  />
                </InfoRow>
              )}
              <InfoRow
                icon={ShieldCheck}
                title="Verification"
                description="Get help with your account documents"
                tone="bg-teal-100 text-teal-800"
              >
                <div className="border-t border-brand-100 p-3 sm:p-4">
                  <div className="flex flex-wrap items-center gap-3 rounded-xl border border-teal-100 bg-teal-50 p-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-800"><LifeBuoy aria-hidden="true" className="size-4" /></span>
                    <p className="min-w-0 flex-1 basis-44 text-sm leading-relaxed text-slate-700">Contact support to check your verification status or update your documents.</p>
                    <Link to="/contact-us" className={outlineClass + " w-full sm:w-auto"}>
                      Contact support <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </div>
              </InfoRow>
              <InfoRow
                icon={CreditCard}
                title="Bank details"
                description="View the bank account linked to your profile"
                tone="bg-amber-100 text-amber-900"
              >
                <DetailsList
                  fields={[
                    ["Bank name", profile.bankName, Landmark],
                    ["Account holder", profile.accountHolder, UserRound],
                    [
                      "Account number",
                      accountEnding ? `•••• ${accountEnding}` : undefined,
                      LockKeyhole,
                    ],
                    ["IFSC", profile.ifsc, Hash],
                  ]}
                />
              </InfoRow>
            </div>
          </section>
        )}

        {section && (
          <section
            id="account-section"
            className={panelClass + " p-4 sm:p-6"}
            aria-labelledby="section-heading"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <section.icon aria-hidden="true" className="size-5" />
            </span>
            <h2
              id="section-heading"
              tabIndex={-1}
              className="mt-3 text-xl font-extrabold text-brand-950"
            >
              {section.label}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {token || section.id === "settings"
                ? section.message
                : "Sign in to access this part of your buyer account."}
            </p>
            {section.id === "settings" && token ? (
              <button
                type="button"
                onClick={signOut}
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-bold text-red-700 hover:bg-red-50"
              >
                <LogOut aria-hidden="true" className="size-4" /> Sign out
              </button>
            ) : (
              <Link
                to={token ? section.to : "/login"}
                className={outlineClass + " mt-4"}
              >
                {token ? section.action : "Sign in"}{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </section>
        )}
      </div>

      <Dialog
        open={editing}
        onClose={() => setEditingToken(null)}
        className="relative z-50"
      >
        <DialogBackdrop className="fixed inset-0 bg-brand-950/50" />
        <div className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
          <DialogPanel className="relative w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <DialogTitle className="text-xl font-extrabold text-brand-950">
                Edit profile
              </DialogTitle>
              <button
                type="button"
                onClick={() => setEditingToken(null)}
                aria-label="Close edit profile"
                className="grid size-11 place-items-center rounded-lg text-slate-600 hover:bg-brand-50"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <label className="mt-3 grid gap-2 rounded-xl border border-dashed border-brand-300 bg-brand-50 p-4 text-sm font-bold text-brand-950">
              <span className="flex items-center gap-2">
                <Camera aria-hidden="true" className="size-5 text-brand-700" />{" "}
                Profile photo
              </span>
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={uploadPhoto}
                className="w-full min-w-0 text-xs font-normal file:mr-2 file:min-h-10 file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:font-semibold file:text-white"
              />
            </label>
            {uploading && (
              <div className="mt-3">
                <LoadingState label="Uploading photo…" />
              </div>
            )}
            {uploadError && (
              <p role="alert" className="mt-3 text-sm text-red-700">
                {uploadError}
              </p>
            )}
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              For changes to your personal, business or bank details,{" "}
              <Link
                to="/contact-us"
                className="font-bold text-brand-700 hover:underline"
              >
                contact support
              </Link>
              .
            </p>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
