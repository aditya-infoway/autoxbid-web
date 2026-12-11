import {
  ArrowRight,
  CalendarDays,
  CarFront,
  ChevronRight,
  CircleHelp,
  CircleUserRound,
  ClipboardList,
  CreditCard,
  Gavel,
  Headphones,
  Trophy,
  Wallet,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  formatOpeningDate,
  formatRupees,
  upcomingAuctions,
} from "@/lib/auctions";
import { buyerSectionPath } from "@/lib/buyerSections";
import { useBuyerToken } from "@/lib/buyerSession";
import HeartButton from "@/components/common/HeartButton";
import { useAuctions } from "@/hooks/useAuctions";

const upcomingUrl = "/vehicles?status=Upcoming";
const stats = [
  {
    label: "Active Bids",
    to: buyerSectionPath("bids"),
    icon: Gavel,
    color: "bg-brand-100 text-brand-800",
  },
  {
    label: "Upcoming Auctions",
    icon: CalendarDays,
    color: "bg-cyan-100 text-cyan-800",
    value: upcomingAuctions.length,
    to: upcomingUrl,
  },
  {
    label: "Won Auctions",
    to: buyerSectionPath("won"),
    icon: Trophy,
    color: "bg-emerald-100 text-emerald-800",
  },
  {
    label: "Available Balance",
    to: buyerSectionPath("wallet"),
    icon: Wallet,
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    label: "Payment Pending",
    to: buyerSectionPath("orders"),
    icon: CreditCard,
    color: "bg-amber-100 text-amber-900",
  },
  {
    label: "Vehicles Purchased",
    to: buyerSectionPath("orders"),
    icon: CarFront,
    color: "bg-rose-100 text-rose-800",
  },
];

const quickLinks = [
  { label: "My profile", to: "/profile", icon: CircleUserRound },
  { label: "All vehicles", to: "/vehicles", icon: CarFront },
  { label: "How bidding works", to: "/how-it-works", icon: CircleHelp },
  { label: "Contact support", to: "/contact-us", icon: Headphones },
];

export default function Dashboard() {
  const token = useBuyerToken();

  const { auctions: upcomingAuctions, loading } = useAuctions("upcoming", 8);

  return (
    <>
      <header className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-linear-to-br from-brand-950 to-brand-700 p-5 text-white sm:mb-6 sm:rounded-3xl sm:p-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Buyer dashboard
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-blue-100">
            Track auction activity and find your next vehicle.
          </p>
        </div>
        <Link
          to="/vehicles"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-brand-800 hover:bg-brand-100"
        >
          Browse auctions <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-6">
        <div className="grid min-w-0 gap-5 sm:gap-6">
          <section
            aria-labelledby="summary-heading"
            className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:p-6"
          >
            <h2
              id="summary-heading"
              className="text-lg font-extrabold text-brand-950"
            >
              Auction summary
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {stats.map(({ label, icon: Icon, color, value, to }) => {
                const content = (
                  <>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-xl ${color}`}
                      >
                        <Icon aria-hidden="true" className="size-4" />
                      </span>
                      {to && (
                        <ChevronRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-brand-600"
                        />
                      )}
                    </div>
                    <p className="mt-3 text-2xl leading-none font-extrabold tracking-tight text-brand-950 tabular-nums">
                      {value ?? (
                        <>
                          <span aria-hidden="true">—</span>
                          <span className="sr-only">Unavailable</span>
                        </>
                      )}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-slate-700 sm:text-sm">
                      {label}
                    </p>
                  </>
                );
                const card =
                  "block h-full rounded-xl border border-brand-100 bg-brand-50/40 p-3 sm:p-4";
                return (
                  <li key={label} className="min-w-0">
                    {to ? (
                      <Link
                        to={to}
                        className={`${card} transition hover:border-brand-300 hover:bg-brand-50`}
                      >
                        {content}
                      </Link>
                    ) : (
                      <div className={card}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              Upcoming Auctions reflects the site catalogue. Dashes indicate
              unavailable account figures.
            </p>
          </section>

          <section
            aria-labelledby="upcoming-heading"
            className="min-w-0 rounded-2xl border border-brand-100 bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-100 px-4 py-3 sm:px-6">
              <h2
                id="upcoming-heading"
                className="text-lg font-extrabold text-brand-950"
              >
                Upcoming vehicles
              </h2>
              <Link
                to={upcomingUrl}
                className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-brand-700 hover:underline"
              >
                View all <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            {/* Grid of smaller cards */}
            <div className="p-4 sm:p-6">
              {!loading && upcomingAuctions.length === 0 && (
                <p className="text-sm text-slate-600">
                  No upcoming auctions right now.
                </p>
              )}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {upcomingAuctions.slice(0, 3).map((auction) => (
                  <div key={auction.id} className="relative min-w-0">
                    <HeartButton
                      auction={auction}
                      className="absolute left-2 top-2 z-10 scale-90"
                    />
                    <Link
                      to={`/vehicles/${auction.id}`}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-100 bg-white transition hover:border-brand-400 hover:shadow-sm"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                        <img
                          loading="lazy"
                          src={auction.image}
                          alt=""
                          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-3">
                        <p className="flex items-center gap-1 text-[10px] font-bold text-brand-700">
                          <CalendarDays
                            aria-hidden="true"
                            className="size-3 shrink-0"
                          />
                          {auction.opensAt && (
                            <time dateTime={auction.opensAt}>
                              {formatOpeningDate(auction.opensAt)}
                            </time>
                          )}
                        </p>
                        <h3 className="mt-1.5 text-sm font-extrabold leading-snug text-brand-950">
                          {auction.name}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-600">
                          <MapPin
                            aria-hidden="true"
                            className="size-3 shrink-0"
                          />
                          {auction.location}
                        </p>
                        <p className="mt-auto flex flex-wrap items-end justify-between gap-1 pt-2.5 text-xs font-bold text-brand-700">
                          <span className="w-full text-[10px] font-medium text-slate-500">
                            Starting bid
                          </span>
                          {formatRupees(auction.startingBid)}
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0"
                          />
                        </p>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <aside
          aria-label="Buyer shortcuts and activity"
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-1 xl:gap-6"
        >
          <section className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
            <h2 className="border-b border-slate-100 px-4 py-4 text-base font-extrabold text-brand-950">
              Quick links
            </h2>
            <ul className="divide-y divide-slate-100">
              {quickLinks.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex min-h-12 items-center gap-3 px-4 text-sm font-semibold text-brand-950 hover:bg-brand-50"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-700"
                    />{" "}
                    {label}
                    <ChevronRight
                      aria-hidden="true"
                      className="ml-auto size-4 shrink-0 text-slate-400"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-brand-100 bg-white p-4 shadow-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <ClipboardList aria-hidden="true" className="size-5" />
            </span>
            <h2 className="mt-3 text-base font-extrabold text-brand-950">
              Account activity
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {token
                ? "Bid history, payments and purchases are currently unavailable here."
                : "Sign in to access your buyer profile."}
            </p>
            {!token && (
              <Link
                to="/login"
                className="mt-3 inline-flex min-h-10 items-center gap-1 text-sm font-bold text-brand-700 hover:underline"
              >
                Sign in <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
