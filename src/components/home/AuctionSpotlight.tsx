import { ArrowRight, Clock, Gavel, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { auctions, formatRupees, selectSponsoredAuction } from "@/lib/auctions";
import AuctionCountdown from "./AuctionCountdown";

export default function AuctionSpotlight() {
  const auction = selectSponsoredAuction(auctions);
  if (!auction) return null;

  return (
    <section aria-labelledby="spotlight-title" className="container-page py-12 sm:py-16">
      <div className="group grid overflow-hidden rounded-3xl bg-brand-950 text-white shadow-xl shadow-brand-950/10 lg:grid-cols-2">
        <div className="relative isolate min-h-52 overflow-hidden bg-slate-900 sm:min-h-72">
          <img src={auction.image} alt={`${auction.name} sample photo`} loading="lazy" className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]" />
          <div className="absolute inset-0 bg-linear-to-t from-brand-950/80 to-transparent" />
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-brand-950/80 px-3 py-1.5 text-xs font-semibold sm:bottom-6 sm:left-6"><MapPin aria-hidden="true" className="size-3.5" /> {auction.location}</span>
        </div>
        <div className="p-5 sm:p-8 lg:p-10">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-200"><span className="h-0.5 w-5 bg-accent-500" /> Sponsored listing</p>
          <h2 id="spotlight-title" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">{auction.name}</h2>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-white/15 py-4">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-blue-200"><Gavel aria-hidden="true" className="size-4" /> Starting bid</dt>
              <dd className="mt-1 text-lg font-bold tabular-nums sm:text-xl">{formatRupees(auction.startingBid)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-blue-200"><Clock aria-hidden="true" className="size-4" /> Time remaining</dt>
              <dd className="mt-1"><AuctionCountdown endsAt={auction.endsAt} className="font-mono text-lg font-bold tabular-nums sm:text-xl" /></dd>
            </div>
          </dl>
          <Link to={`/vehicles/${auction.id}`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-brand-900 transition hover:bg-brand-100">
            Explore this vehicle <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
