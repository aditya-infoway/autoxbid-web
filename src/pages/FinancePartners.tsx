import { useState } from "react";
import { CalendarDays, CarFront, ClipboardList, Gavel, Headphones, Landmark, LockKeyhole, MapPin, ReceiptText, Send, ShieldCheck } from "lucide-react";
import { PageCallout, PageLink, ProcessTimeline } from "@/components/common/InformationPage";
import SearchableFilter from "@/components/home/SearchableFilter";
import BankCarousel from "@/components/home/FinancePartners";
import { auctions } from "@/lib/auctions";
import { indianCities } from "@/lib/indianCities";
import { partnerSteps } from "@/lib/auctionGuidance";

const benefits = [
  { title: "Online auction listings", description: "Present vehicle inventories in a browsable catalog.", icon: Gavel },
  { title: "Clear listing terms", description: "Show the location, schedule, and opening bid for each vehicle.", icon: ClipboardList },
  { title: "Planned sale windows", description: "Organise vehicles into scheduled auctions.", icon: CalendarDays },
  { title: "Vehicle discovery", description: "Help buyers find listings by make, body style, and location.", icon: CarFront },
  { title: "Settlement planning", description: "Prepare payment and handover instructions ahead of the sale.", icon: ReceiptText },
];

const onboarding = [
  { title: "Business verification", description: "Identify the documents needed to verify your company.", icon: ShieldCheck },
  { title: "Onboarding guidance", description: "Review the information needed for your first listing.", icon: Headphones },
  { title: "Location-based listings", description: "Show buyers where vehicles can be inspected or collected.", icon: MapPin },
  { title: "Account access", description: "Use the account preview to explore the partner entry point.", icon: LockKeyhole },
];

export default function FinancePartners() {
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <section className="border-b border-brand-100 bg-white">
        <div className="container-page grid items-center gap-6 py-8 sm:py-11 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div className="border-l-4 border-accent-500 pl-4 sm:pl-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl lg:text-5xl">Finance Partners</h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-700 sm:text-base">An auction workflow for banks, NBFCs, and finance companies preparing vehicles for sale.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PageLink to="#partner-registration">Become a finance partner</PageLink>
              <a href="#partner-process" className="px-2 py-2 text-sm font-bold text-brand-700 hover:underline">See the process</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2" aria-hidden="true">
            <img src={auctions[3].image} alt="" className="aspect-[1.55] w-full object-cover" />
            <img src={auctions[4].image} alt="" className="aspect-[1.55] w-full object-cover" />
          </div>
        </div>
      </section>
      <BankCarousel strip />
      <section id="partner-benefits" className="container-page py-10 sm:py-14">
        <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">Why Partner With AutoBid?</h2>
        <ul className="mt-5 grid grid-cols-2 border-t border-brand-200 sm:grid-cols-3 lg:grid-cols-5">
          {benefits.map(({ title, description, icon: Icon }) => (
            <li key={title} className="border-b border-brand-100 px-2 py-4 first:pl-0 sm:px-3">
              <Icon aria-hidden="true" className="size-5 text-brand-600" />
              <h3 className="mt-2 text-sm font-extrabold text-brand-950">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{description}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="border-y border-brand-100 bg-brand-50">
        <ProcessTimeline id="partner-process" title="How Partner Auctions Work" items={partnerSteps} />
      </div>
      <section id="partner-registration" aria-labelledby="registration-title" className="container-page py-12 sm:py-18">
        <div className="grid overflow-hidden rounded-[1.75rem] border border-brand-200 bg-white shadow-xl shadow-brand-950/5 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative isolate overflow-hidden border-t-4 border-accent-500 bg-brand-950 p-6 text-white sm:p-9">
            <Landmark aria-hidden="true" className="pointer-events-none absolute -bottom-12 -right-12 -z-10 size-64 text-white/10" strokeWidth={0.6} />
            <h2 id="registration-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Become a Finance Partner</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100">Prepare your company details and tell us what types of vehicles you plan to auction.</p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-blue-200">This registration form is a preview. Use sample details and a sample attachment.</p>
          </div>
          <form className="grid gap-4 p-4 sm:grid-cols-2 sm:p-7" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            if (!data.get("companyType")) {
              setFeedback("Select a company type before continuing.");
              event.currentTarget.querySelector<HTMLInputElement>("#companyType-search")?.focus();
              return;
            }
            if (!data.get("city")) {
              setFeedback("Select an Indian city before continuing.");
              event.currentTarget.querySelector<HTMLInputElement>("#city-search")?.focus();
              return;
            }
            const file = data.get("companyDocument");
            if (file instanceof File && file.size > 0) {
              if (file.size > 5 * 1024 * 1024 || !/\.(pdf|jpe?g|png)$/i.test(file.name)) {
                setFeedback("Choose a PDF, JPG, or PNG file up to 5 MB.");
                return;
              }
            }
            setFeedback("Preview complete. The registration and any attachment stayed in your browser.");
          }}>
            <label className="info-field">Company name<input name="company" required autoComplete="organization" /></label>
            <label className="info-field">Contact person<input name="name" required autoComplete="name" /></label>
            <label className="info-field">Work email<input name="email" type="email" required autoComplete="email" /></label>
            <label className="info-field">Mobile number<input name="phone" type="tel" required autoComplete="tel" /></label>
            <SearchableFilter name="companyType" label="Company type (required)" required placeholder="Search or select company type" options={["Bank", "NBFC", "Other finance company"]} defaultValue="" />
            <SearchableFilter name="city" label="City (required)" placeholder="Search Indian cities" options={indianCities} defaultValue="" required />
            <label className="info-field sm:col-span-2">Message (optional)<textarea name="message" rows={3} /></label>
            <label className="info-field min-w-0 sm:col-span-2">
              Company document (optional)
              <input className="max-w-full text-xs" name="companyDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" />
              <span className="text-xs font-normal text-slate-500">PDF, JPG or PNG, up to 5 MB.</span>
            </label>
            <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700 sm:col-span-2"><Send aria-hidden="true" className="size-4" /> Preview registration</button>
            {feedback && <p role="status" className="rounded-lg bg-brand-50 p-3 text-sm text-brand-900 sm:col-span-2">{feedback}</p>}
          </form>
        </div>
      </section>
      <PageCallout title="Already a partner?" description="Open the account preview from the partner entry point." to="/login" action="Partner login" />
      <section id="partner-support" className="border-b border-brand-100 bg-white">
        <div className="container-page py-10 sm:py-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">Partner Onboarding and Support</h2>
          <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {onboarding.map(({ title, description, icon: Icon }) => (
              <div key={title} className="grid grid-cols-[auto_1fr] gap-x-3 border-t border-brand-100 py-4">
                <Icon aria-hidden="true" className="row-span-2 size-5 text-brand-600" />
                <dt className="text-sm font-bold text-brand-950">{title}</dt>
                <dd className="mt-1 text-sm text-slate-600">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <PageCallout title="Have a question about partnering?" description="Find AutoBid’s support details or preview a finance enquiry." to="/contact-us" action="Contact Us" />
    </>
  );
}
