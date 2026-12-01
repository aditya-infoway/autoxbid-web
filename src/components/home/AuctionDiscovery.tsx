import { ArrowRight, CalendarDays, CarFront, ChevronDown, Timer } from "lucide-react";
import { Link } from "react-router-dom";

const collections = [
  { title: "Ending soon", description: "Find auctions close to their finish.", to: "/vehicles?status=Ending+Soon", icon: Timer, color: "bg-red-50 text-accent-500" },
  { title: "Coupes", description: "Browse two-door classics and sports cars.", to: "/vehicles?type=Coupe", icon: CarFront, color: "bg-brand-50 text-brand-600" },
  { title: "Upcoming auctions", description: "See what’s scheduled to open next.", to: "/vehicles?status=Upcoming", icon: CalendarDays, color: "bg-brand-50 text-brand-600" },
];

const questions = [
  { question: "How do I find an auction that’s ending soon?", answer: "Open the Ending Soon collection to see listings marked as close to their finish. Each listing shows its remaining time alongside the current bid." },
  { question: "What’s the difference between a starting bid and a current bid?", answer: "The starting bid is the opening amount for the auction. The current bid is the highest bid shown on the listing at that point." },
  { question: "What should I check before bidding?", answer: "Review the vehicle condition, seller details, location, and pickup options. Include any applicable fees and transport costs when setting your budget." },
];

export function AuctionDiscovery() {
  return (
    <section aria-labelledby="collections-title" className="border-y border-brand-100 bg-brand-50/60 py-12 sm:py-16">
      <div className="container-page">
        <h2 id="collections-title" className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">Explore auctions</h2>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
          {collections.map(({ title, description, to, icon: Icon, color }) => (
            <Link key={to} to={to} className="group flex min-w-0 flex-col rounded-2xl border border-brand-100 bg-white p-3.5 shadow-sm transition hover:border-brand-300 hover:shadow-md sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className={`grid size-10 place-items-center rounded-xl ${color}`}><Icon aria-hidden="true" className="size-5" /></span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand-600 transition motion-safe:group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-4 text-sm font-bold text-brand-950 sm:text-lg">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AuctionFaq() {
  return (
    <section id="auction-faq" aria-labelledby="faq-title" className="border-t border-brand-100 bg-white py-12 sm:py-16">
      <div className="container-page grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <h2 id="faq-title" className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">Auction FAQs</h2>
          <Link to="/how-it-works" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline hover:underline-offset-4">
            Read the buyer guide <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-2.5">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group rounded-xl border border-brand-100 bg-brand-50/60 open:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-sm font-bold text-brand-950 hover:bg-brand-50 [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-brand-600 transition group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
