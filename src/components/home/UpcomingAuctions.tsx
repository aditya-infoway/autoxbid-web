import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { formatOpeningDate, formatRupees } from "@/lib/auctions";

import { useCarousel } from "./useCarousel";
import { useAuctions } from "@/hooks/useAuctions";
import HeartButton from "@/components/common/HeartButton";

export default function UpcomingAuctions() {
  const { auctions: upcomingAuctions, loading } = useAuctions("upcoming", 8);
  const { index, last, move, isVisible, style, onTouchStart, onTouchEnd } =
    useCarousel(upcomingAuctions.length, 4);

  return (
    <section
      id="upcoming-auctions"
      aria-labelledby="upcoming-title"
      className="bg-brand-50/60 py-12 sm:py-16"
    >
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="upcoming-title"
              className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl"
            >
              Upcoming Auctions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Preview vehicles before bidding opens.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/vehicles?status=Upcoming"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-600 px-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
            >
              View All <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <button
              type="button"
              aria-label="Previous upcoming auction"
              disabled={index === 0}
              onClick={() => move(-1)}
              className="carousel-button"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next upcoming auction"
              disabled={index === last}
              onClick={() => move(1)}
              className="carousel-button"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
        {!loading && upcomingAuctions.length === 0 && (
          <p className="mt-6 text-sm text-slate-600">
            No upcoming auctions right now.
          </p>
        )}
        <div
          className="carousel-viewport mt-6"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <ul
            style={style}
            className="carousel-track"
            aria-label="Upcoming vehicle listings"
          >
            {upcomingAuctions.map((auction, item) => (
              <li
                key={auction.id}
                inert={!isVisible(item)}
                className="relative min-w-0"
              >
                <HeartButton
                  auction={auction}
                  className="absolute left-2.5 top-2.5 z-10"
                />
                <Link
                  to={`/vehicles/${auction.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition hover:border-brand-400 hover:shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-video">
                    <img
                      loading="lazy"
                      src={auction.image}
                      alt=""
                      className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                    <p className="flex items-center gap-1 text-[10px] font-bold text-brand-700 sm:text-xs">
                      <CalendarDays
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                      />
                      {auction.opensAt && (
                        <time dateTime={auction.opensAt}>
                          {formatOpeningDate(auction.opensAt)}
                        </time>
                      )}
                    </p>
                    <h3 className="mt-2 text-xs font-extrabold leading-snug text-brand-950 sm:text-base">
                      {auction.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-600 sm:text-xs">
                      <MapPin aria-hidden="true" className="size-3 shrink-0" />
                      {auction.location}
                    </p>
                    <p className="mt-auto flex flex-wrap items-end justify-between gap-1 pt-3 text-xs font-bold text-brand-700 sm:text-sm">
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
