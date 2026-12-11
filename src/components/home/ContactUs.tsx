import { Mail, Phone } from "lucide-react";
import { supportEmail, supportPhone } from "@/lib/siteContact";

export default function ContactUs({
  title = "Contact Us",
}: {
  title?: string;
}) {
  return (
    <section
      id="contact-us"
      aria-labelledby="contact-title"
      className="border-t border-brand-100 bg-brand-50 py-12 sm:py-16"
    >
      <div className="container-page grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:items-center">
        <div>
          <h2
            id="contact-title"
            className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Questions about a listing, bidding, or your account?
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Support details are placeholders for this preview.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-brand-100 bg-white p-4">
            <Phone
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-600"
            />
            <div>
              <p className="text-xs font-semibold text-slate-600">Phone</p>
              <p className="text-sm font-bold text-brand-950">{supportPhone}</p>
            </div>
          </div>
          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-brand-100 bg-white p-4">
            <Mail
              aria-hidden="true"
              className="size-5 shrink-0 text-brand-600"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-600">Email</p>
              <p className="wrap-anywhere text-sm font-bold text-brand-950">
                {supportEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
