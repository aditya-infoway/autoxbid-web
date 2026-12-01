import { ArrowRight, CarFront, Gavel, ListFilter, ScanSearch } from "lucide-react";

const steps = [
  { title: "Find a vehicle", text: "Filter listings by make, body style, location, or auction status.", icon: ListFilter },
  { title: "Review the listing", text: "Check the seller, vehicle location, starting bid, and time remaining.", icon: ScanSearch },
  { title: "Set your limit", text: "Decide what you’re willing to spend before the auction closes.", icon: Gavel },
];

export default function BuyerGuide() {
  return (
    <>
      <section id="buyer-guide" aria-labelledby="buyer-guide-title" className="border-y border-brand-100 bg-brand-50 py-12 sm:py-16">
        <div className="container-page">
          <h2 id="buyer-guide-title" className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">How to buy at auction</h2>
          <div className="mt-7 grid gap-3 sm:gap-4 lg:grid-cols-3">
            {steps.map(({ title, text, icon: Icon }) => (
              <article key={title} className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm transition hover:border-brand-300 hover:shadow-md sm:p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon aria-hidden="true" className="size-5" /></span>
                <div>
                  <h3 className="font-bold text-brand-950">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="financing" aria-labelledby="financing-title" className="container-page py-12 sm:py-16">
        <div className="relative isolate overflow-hidden rounded-2xl bg-brand-900 px-5 py-8 text-white sm:px-10 sm:py-12">
          <CarFront aria-hidden="true" strokeWidth={0.7} className="pointer-events-none absolute -bottom-16 -right-12 -z-10 size-64 -rotate-12 text-white/10 sm:-bottom-28 sm:size-96" />
          <h2 id="financing-title" className="max-w-lg text-2xl font-extrabold tracking-tight sm:text-3xl">Planning to finance your vehicle?</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-blue-100 sm:text-base">Confirm your budget and arrange financing before you bid. Check listing fees and account for transport when setting your limit.</p>
          <a href="#live-auctions" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-brand-900 transition hover:bg-blue-100">
            Explore auctions <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </section>
    </>
  );
}
