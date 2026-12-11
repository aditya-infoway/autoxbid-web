import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, CarFront, Clock3, Gavel, Heart, MapPin, RotateCcw } from "lucide-react";
import HeartButton from "@/components/common/HeartButton";
import { LoadingState } from "@/components/common/LoadingState";
import AuctionCountdown from "@/components/home/AuctionCountdown";
import { useWishlist } from "@/context/wishlist-context";
import { formatOpeningDate, formatRupees, type Auction } from "@/lib/auctions";
import "./Wishlist.css";

function SavedAuctionPhoto({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = useState(false);

  if (!src?.trim() || failed) {
    return (
      <div className="wishlist-photo-placeholder text-xs font-medium text-slate-600">
        <CarFront aria-hidden="true" className="size-7 text-brand-600" />
        Photo unavailable
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="wishlist-photo-image"
    />
  );
}

function SavedAuctionCard({ auction }: { auction: Auction }) {
  const { id, name, status, image, company, location, startingBid, opensAt, endsAt } = auction;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="wishlist-photo overflow-hidden border-b border-brand-100 bg-brand-50">
        <SavedAuctionPhoto key={image} src={image} name={name} />
        <span className={`wishlist-status rounded-full border px-2.5 py-1 text-xs font-bold shadow-sm ${
          status === "Live" ? "border-rose-200 bg-rose-50 text-rose-800"
            : status === "Ending Soon" ? "border-amber-200 bg-amber-50 text-amber-900"
            : "border-brand-200 bg-brand-50 text-brand-800"
        }`}>
          {status}
        </span>
        <HeartButton auction={auction} className="wishlist-remove" />
      </div>
      <div className="wishlist-card-body">
        <div>
          <h2 className="font-extrabold leading-snug wrap-break-word text-brand-950">{name}</h2>
          {(company || location) && (
            <div className="wishlist-meta text-xs text-slate-600">
              {company && (
                <p className="flex items-start gap-1.5"><Building2 aria-hidden="true" className="size-4 shrink-0 text-brand-600" /><span className="min-w-0 wrap-break-word">{company}</span></p>
              )}
              {location && (
                <p className="flex items-start gap-1.5"><MapPin aria-hidden="true" className="size-4 shrink-0 text-brand-600" /><span className="min-w-0 wrap-break-word">{location}</span></p>
              )}
            </div>
          )}
        </div>
        <div className="wishlist-bid rounded-lg border border-brand-100 bg-brand-50">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"><Gavel aria-hidden="true" className="size-4 text-brand-600" />Starting bid</p>
            <p className="text-base font-extrabold text-brand-950">{formatRupees(startingBid)}</p>
        </div>
        <div className="wishlist-card-footer">
          <div className="wishlist-timer text-xs text-slate-700">
            <Clock3 aria-hidden="true" className="size-4 shrink-0 text-brand-600" />
            {status === "Upcoming" ? (
              opensAt ? <time dateTime={opensAt}>{formatOpeningDate(opensAt)}</time> : "Opening time unavailable"
            ) : (
              <span>Ends in{" "}<AuctionCountdown endsAt={endsAt} className="font-semibold tabular-nums text-brand-950" /></span>
            )}
          </div>
          <Link
            to={`/vehicles/${id}`}
            aria-label={`View auction for ${name}`}
            className="wishlist-action wishlist-action-outline"
          >
            View auction <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Wishlist() {
  const { items, listStatus, retryList } = useWishlist();

  return (
    <section aria-labelledby="wishlist-title" className="wishlist-page">
      <header className="wishlist-heading rounded-2xl border border-brand-100 bg-white shadow-sm">
        <div className="flex min-w-0 items-center gap-3">
          <span className="wishlist-heading-icon rounded-xl bg-rose-50">
            <Heart aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <h1 id="wishlist-title" className="text-xl font-extrabold tracking-tight text-brand-950 sm:text-2xl">Saved Auctions</h1>
            {listStatus === "ready" && (
              <p aria-live="polite" className="mt-0.5 text-sm text-slate-600">{items.length} saved {items.length === 1 ? "auction" : "auctions"}</p>
            )}
          </div>
        </div>
        <Link to="/vehicles" className="wishlist-action wishlist-action-primary">
          Browse vehicles <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </header>

      {listStatus === "loading" ? (
        <div className="grid min-h-52 place-items-center rounded-2xl border border-brand-100 bg-white p-6">
          <LoadingState label="Loading saved auctions…" />
        </div>
      ) : listStatus === "error" ? (
        <div className="grid min-h-52 place-content-center justify-items-center gap-3 rounded-2xl border border-brand-100 bg-white p-6 text-center">
          <p role="alert" className="text-sm font-semibold text-brand-950">Could not load your saved auctions.</p>
          <button type="button" onClick={retryList} className="wishlist-action wishlist-action-outline">
            <RotateCcw aria-hidden="true" className="size-4" /> Try again
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="grid min-h-60 place-content-center justify-items-center gap-3 rounded-2xl border border-dashed border-brand-200 bg-white p-6 text-center">
          <Heart aria-hidden="true" className="size-7 text-brand-600" />
          <h2 className="font-extrabold text-brand-950">No saved auctions yet</h2>
          <p className="max-w-xs text-sm text-slate-600">Tap the heart on an auction to find it here later.</p>
        </div>
      ) : (
        <ul className="wishlist-grid">
          {items.map((auction) => (
            <li key={auction.id} className="min-w-0"><SavedAuctionCard auction={auction} /></li>
          ))}
        </ul>
      )}
    </section>
  );
}
