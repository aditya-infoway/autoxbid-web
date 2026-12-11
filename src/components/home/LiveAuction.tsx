// src/components/home/LiveAuctions.tsx
import {
  Heart,
  Clock,
  MapPin,
  Building2,
  ShieldCheck,
  Gavel,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import { Link, useSearchParams } from "react-router-dom";

// import { auctions, formatOpeningDate, formatRupees, selectSponsoredAuction, type Auction } from "@/lib/auctions";
import { formatOpeningDate, formatRupees, type Auction } from "@/lib/auctions";
import AuctionCountdown from "./AuctionCountdown";
import { useAuctions } from "@/hooks/useAuctions";
import HeartButton from "@/components/common/HeartButton";

function StatusBadge({
  status,
  large = false,
}: {
  status: Auction["status"];
  large?: boolean;
}) {
  const isLive = status === "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold text-white backdrop-blur-md shadow-sm ${
        large
          ? "px-3 py-1 text-xs"
          : "px-1.5 py-0.5 text-[9px] sm:px-2.5 sm:text-[10px]"
      } ${isLive ? "bg-accent-500/90" : "bg-zinc-900/80"}`}
    >
      {isLive && (
        <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
      )}
      {status}
    </span>
  );
}

/* Normal card (cols 1-3) */
function AuctionCard({ auction }: { auction: Auction }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl hover:border-brand-200 lg:h-auto">
      <div className="relative h-28 w-full sm:h-48 shrink-0 overflow-hidden bg-zinc-100">
        <img
          loading="lazy"
          src={auction.image}
          alt={auction.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-1 p-1.5 sm:p-3">
          {/* <button className="rounded-full bg-white/90 p-1.5 text-zinc-600 backdrop-blur-sm transition-colors hover:text-accent-500 hover:bg-white shadow-sm">
            <Heart className="h-4 w-4" />
          </button> */}
             <HeartButton auction={auction} />
          <StatusBadge status={auction.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-2 sm:p-4">
        <div className="mb-3">
          <h3 className="line-clamp-2 min-h-8 text-xs font-bold leading-4 text-zinc-900 sm:line-clamp-1 sm:min-h-0 sm:text-base sm:leading-normal">
            {auction.name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-zinc-500 sm:text-xs">
            <div className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{auction.company}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{auction.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <div className="mb-2 grid grid-cols-1 gap-1 rounded-lg border border-zinc-100 bg-zinc-50 p-1.5 text-center sm:mb-3 sm:gap-2 sm:p-2.5">
            <div>
              <p className="text-[9px] font-medium uppercase leading-tight sm:text-[10px] sm:tracking-wider text-zinc-500">
                Starting Bid
              </p>
              <p className="mt-0.5 text-[10px] sm:text-sm font-semibold text-zinc-900">
                {formatRupees(auction.startingBid)}
              </p>
            </div>
            {/* <div>
              <p className="text-[9px] font-medium uppercase leading-tight sm:text-[10px] sm:tracking-wider text-brand-600">Current Bid</p>
              <p className="mt-0.5 text-[10px] sm:text-sm font-bold text-brand-700">{auction.opensAt ? "—" : formatRupees(auction.currentBid)}</p>
            </div> */}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center gap-1 text-[10px] sm:gap-1.5 sm:text-xs font-medium text-zinc-700">
              <Clock className="h-3.5 w-3.5 text-zinc-400" />
              <span>
                {auction.opensAt ? (
                  <time dateTime={auction.opensAt}>
                    {formatOpeningDate(auction.opensAt)}
                  </time>
                ) : (
                  <>
                    Ends in:{" "}
                    <AuctionCountdown
                      endsAt={auction.endsAt}
                      className="font-mono font-bold text-zinc-900"
                    />
                  </>
                )}
              </span>
            </div>
            <Link
              to={`/vehicles/${auction.id}`}
              aria-label={`View auction: ${auction.name}`}
              className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-2 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
            >
              View Auction{" "}
              <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedAuctionCard({ auction }: { auction: Auction }) {
  return (
    <article
      aria-label="Sponsored auction"
      className="group flex min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border-2 border-amber-400 bg-white shadow-md shadow-amber-900/10"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-950 px-3 py-2.5 text-white">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-200">
          <Sparkles aria-hidden="true" className="size-4 shrink-0" />
          Sponsored
        </span>
        <StatusBadge status={auction.status} />
      </div>
      <div className="relative min-h-44 flex-1 overflow-hidden bg-brand-950 sm:min-h-52 lg:min-h-[26rem]">
        <img
          loading="lazy"
          src={auction.image}
          alt={auction.name}
          className="absolute inset-0 size-full object-cover object-[45%_center] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
        />
         <HeartButton auction={auction} className="absolute left-3 top-3" />
      </div>
      <div className="bg-linear-to-b from-amber-50/80 to-white p-3 sm:p-4">
        <h3 className="text-lg font-extrabold leading-tight tracking-tight text-brand-950">
          {auction.name}
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Building2 aria-hidden="true" className="size-3.5 shrink-0" />
            {auction.company}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
            {auction.location}
          </span>
        </div>
        <dl className="my-3 grid grid-cols-1 gap-2 rounded-xl border border-amber-100 bg-white p-2.5 text-center">
          <div className="min-w-0">
            <dt className="text-[10px] font-semibold text-slate-600">
              Starting bid
            </dt>
            <dd className="mt-0.5 text-xs font-bold tabular-nums text-slate-900 xl:text-sm ">
              {formatRupees(auction.startingBid)}
            </dd>
          </div>
          {/* <div className="min-w-0">
            <dt className="text-[10px] font-semibold text-brand-700">Current bid</dt>
            <dd className="mt-0.5 text-xs font-extrabold tabular-nums text-brand-700 xl:text-sm">{formatRupees(auction.currentBid)}</dd>
          </div> */}
        </dl>
        <div className="mb-3 flex items-center justify-center gap-2 text-xs font-medium text-slate-700">
          <Clock aria-hidden="true" className="size-4 text-brand-600" />
          <span>
            Ends in:{" "}
            <AuctionCountdown
              endsAt={auction.endsAt}
              className="font-mono font-bold text-brand-950"
            />
          </span>
        </div>
        <Link
          to={`/vehicles/${auction.id}`}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-2 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-brand-700"
        >
          <Gavel aria-hidden="true" className="size-4 shrink-0" />
          View Featured Auction
        </Link>
      </div>
    </article>
  );
}

/* Small dark box under the big card (fills row 2's bottom space) */
function VerifiedBox() {
  return (
    <div className="flex h-20 shrink-0 items-center justify-center gap-2 rounded-2xl bg-zinc-900 shadow-xl">
      <ShieldCheck className="h-5 w-5 text-emerald-400" />
      <span className="text-base font-semibold text-white">100% Verified</span>
    </div>
  );
}

export default function LiveAuctions({
  catalog = false,
}: {
  catalog?: boolean;
}) {
  const [filters] = useSearchParams();
  // const matching = auctions.filter((auction) =>
  //   (catalog || filters.get("status") === "Upcoming" || auction.status !== "Upcoming") &&
  //   (["type", "brand", "location", "status"] as const).every((field) => {

  const needUpcoming = catalog || filters.get("status") === "Upcoming";
  const live = useAuctions("live");
  const upcoming = useAuctions("upcoming", undefined, needUpcoming);
  const sponsored = useAuctions("sponsored", 1, !needUpcoming);
  const loading = live.loading || upcoming.loading;
  const failed = live.error || upcoming.error;
  const source = needUpcoming
    ? [...live.auctions, ...upcoming.auctions]
    : live.auctions;
  const matching = source.filter((auction) =>
    (["type", "brand", "location", "status"] as const).every((field) => {
      const value = filters.get(field);
      return !value || auction[field] === value;
    }),
  );

  const isFiltered = filters.size > 0;
  const featured = isFiltered ? undefined : sponsored.auctions[0];
  const standard = matching;
  const status = filters.get("status");
  const title =
    status === "Upcoming"
      ? "Upcoming Auctions"
      : status === "Ending Soon"
        ? "Ending Soon"
        : catalog
          ? "All Vehicles"
          : "Live Auctions";
  const clearTo = catalog ? "/vehicles" : "/#live-auctions";
  const ActionIcon = isFiltered ? RotateCcw : ArrowRight;

  return (
    <section
      id="live-auctions"
      className={
        catalog ? "bg-white py-10 sm:py-14" : "bg-white py-12 md:py-24"
      }
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3 sm:mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-zinc-600" aria-live="polite">
              {isFiltered
                ? `${matching.length} matching ${matching.length === 1 ? "auction" : "auctions"}`
                : "Bid on premium vehicles before time runs out."}
            </p>
          </div>
          {(!catalog || isFiltered) && (
            <Link
              to={isFiltered ? clearTo : "/vehicles"}
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-sm font-bold text-brand-700 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white sm:px-4"
            >
              {isFiltered ? "Clear filters" : "View all auctions"}
              <ActionIcon
                aria-hidden="true"
                className={
                  isFiltered
                    ? "size-4"
                    : "size-4 transition motion-safe:group-hover:translate-x-0.5"
                }
              />
            </Link>
          )}
        </div>

        {/* 4 columns: 3 for the normal cards (2 rows), 1 for the big card + verified box */}
        <div
          id="auction-listings"
          className={`grid grid-flow-row-dense grid-cols-2 gap-2.5 sm:gap-6 lg:items-start ${featured ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {loading && (
            <p className="col-span-full text-sm text-slate-600">
              Loading auctions…
            </p>
          )}
          {!loading && failed && (
            <p className="col-span-full rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">
              Couldn't load auctions. Please try again.
            </p>
          )}
          {!loading && !failed && !matching.length && (
            <p className="col-span-full rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm text-slate-700">
              {filters.get("status") === "Upcoming"
                ? "There are no upcoming auctions listed."
                : "No auctions match these filters. Try a different combination."}
            </p>
          )}
          {featured && (
            <div className="col-span-2 flex min-w-0 flex-col gap-3 lg:col-span-1 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:self-stretch">
              <FeaturedAuctionCard auction={featured} />
              <VerifiedBox />
            </div>
          )}
          {standard.map((auction) => (
            <AuctionCard key={auction.id} auction={auction} />
          ))}
        </div>
      </div>
    </section>
  );
}
