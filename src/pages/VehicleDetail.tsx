import { useState } from "react";
import { ArrowLeft, Building2, Camera, CarFront, ChevronLeft, ChevronRight, Clock, Gavel, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import AuctionCountdown from "@/components/home/AuctionCountdown";
import { auctions, formatOpeningDate, formatRupees, type Auction } from "@/lib/auctions";

const views = [
  { label: "Full photo", position: "object-contain" },
  { label: "Vehicle close-up", position: "origin-center object-cover scale-125" },
  { label: "Photo detail", position: "origin-bottom object-cover scale-150" },
];

function VehicleGallery({ auction }: { auction: Auction }) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label="Vehicle photo gallery" className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-950 sm:aspect-video">
        <img key={active} src={auction.image} alt={`${auction.name} — ${views[active].label}`} className={`h-full w-full motion-safe:animate-photo-in ${views[active].position}`} />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-linear-to-t from-black/85 to-transparent px-3 pb-3 pt-8 text-white sm:px-5 sm:pb-5">
          <span aria-live="polite" className="inline-flex items-center gap-2 text-xs font-semibold sm:text-sm">
            <Camera aria-hidden="true" className="size-4" /> {views[active].label}
          </span>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous photo view" onClick={() => setActive((index) => (index + views.length - 1) % views.length)} className="grid size-10 place-items-center rounded-full bg-white/20 transition hover:bg-white/35"><ChevronLeft className="size-5" /></button>
            <button type="button" aria-label="Next photo view" onClick={() => setActive((index) => (index + 1) % views.length)} className="grid size-10 place-items-center rounded-full bg-white/20 transition hover:bg-white/35"><ChevronRight className="size-5" /></button>
          </div>
        </div>
      </div>
      <div className="mt-3 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
        {views.map(({ label, position }, index) => (
          <button key={label} type="button" aria-label={label} aria-pressed={active === index} onClick={() => setActive(index)} className="overflow-hidden rounded-xl border-2 border-transparent bg-slate-900 text-white transition hover:border-brand-400 aria-pressed:border-brand-500">
            <span className="block aspect-[2/1] overflow-hidden"><img src={auction.image} alt="" className={`h-full w-full ${position}`} /></span>
            <span className="block px-1 py-1.5 text-[10px] font-semibold sm:text-xs">{label}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-600">Sample photo with zoomed views.</p>
    </section>
  );
}

function VehicleListing({ auction }: { auction: Auction }) {
  const specs = [
    { label: "Model year", value: auction.name.split(" ")[0] },
    { label: "Make", value: auction.brand },
    { label: "Body style", value: auction.type },
    { label: "Seller", value: auction.company },
    { label: "Location", value: auction.location },
    { label: "Auction ID", value: `#${auction.id}` },
  ];

  return (
    <div className="bg-slate-50">
      <div className="border-b border-brand-100 bg-white">
        <div className="container-page py-7 sm:py-10">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-5xl">{auction.name}</h1>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="size-4 text-brand-600" />{auction.location}</span>
            <span className="inline-flex items-center gap-1.5"><Building2 aria-hidden="true" className="size-4 text-brand-600" />{auction.company}</span>
          </div>
        </div>
      </div>
      <div className="container-page grid items-start gap-5 py-6 sm:gap-7 sm:py-9 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <VehicleGallery auction={auction} />
        <aside aria-labelledby="auction-summary-title" className="min-w-0 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-lg lg:sticky lg:top-32 lg:row-span-2">
          <div className="border-b border-white/15 p-5 sm:p-6">
            <h2 id="auction-summary-title" className="flex items-center gap-2 text-lg font-bold"><Gavel aria-hidden="true" className="size-5 text-brand-300" /> Auction summary</h2>
            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <dt className="text-xs font-semibold text-blue-200">Current bid</dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">{auction.opensAt ? "—" : formatRupees(auction.currentBid)}</dd>
              </div>
              <div className="border-l border-white/20 pl-3">
                <dt className="text-xs font-semibold text-blue-200">Starting bid</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums sm:text-xl">{formatRupees(auction.startingBid)}</dd>
              </div>
            </dl>
          </div>
          <div className="p-5 sm:p-6">
            <p className="flex items-center gap-2 text-xs font-semibold text-blue-200"><Clock aria-hidden="true" className="size-4" /> {auction.opensAt ? "Scheduled opening" : "Time remaining"}</p>
            {auction.opensAt ? (
              <time dateTime={auction.opensAt} className="mt-1 block text-2xl font-bold">{formatOpeningDate(auction.opensAt)}</time>
            ) : (
              <AuctionCountdown auction={auction} className="mt-1 block font-mono text-2xl font-bold tabular-nums sm:text-3xl" />
            )}
            <p className="mt-3 text-xs leading-relaxed text-blue-100">Demo auction. Prices and timing are for preview.</p>
          </div>
        </aside>
        <section aria-labelledby="vehicle-details-title" className="min-w-0 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 id="vehicle-details-title" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-brand-950"><CarFront aria-hidden="true" className="size-5 text-brand-600" /> Vehicle details</h2>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-3">
            {specs.map(({ label, value }) => (
              <div key={label} className="border-t border-slate-100 py-3">
                <dt className="text-xs font-semibold text-slate-500">{label}</dt>
                <dd className="mt-1 wrap-break-word text-sm font-bold text-brand-950">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}

export default function VehicleDetail() {
  const { id } = useParams();
  const auction = auctions.find((entry) => String(entry.id) === id);

  if (auction) return <VehicleListing key={auction.id} auction={auction} />;

  return (
    <section className="container-page py-16">
      <h1 className="text-3xl font-extrabold text-brand-950">Auction not found</h1>
      <p className="mt-2 text-slate-600">This vehicle isn’t listed in the catalog.</p>
      <Link to="/vehicles" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline"><ArrowLeft aria-hidden="true" className="size-4" /> Browse auctions</Link>
    </section>
  );
}
