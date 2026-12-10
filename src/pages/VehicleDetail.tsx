import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gavel,
  MapPin,
  Check,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import AuctionCountdown from "@/components/home/AuctionCountdown";
import {
  formatOpeningDate,
  formatRupees,
  type AuctionDetail,
} from "@/lib/auctions";
import { useAuction } from "@/hooks/useAuction";

function VehicleGallery({ name, images }: { name: string; images: string[] }) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return (
      <section
        aria-label="Vehicle photo gallery"
        className="grid aspect-video place-items-center rounded-2xl bg-slate-100 text-sm text-slate-500"
      >
        No photos uploaded
      </section>
    );
  }

  return (
    <section aria-label="Vehicle photo gallery" className="min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-950 sm:aspect-video">
        <img
          key={active}
          src={images[active]}
          alt={`${name} — photo ${active + 1}`}
          className="h-full w-full object-cover motion-safe:animate-photo-in"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-linear-to-t from-black/85 to-transparent px-3 pb-3 pt-8 text-white sm:px-5 sm:pb-5">
          <span
            aria-live="polite"
            className="inline-flex items-center gap-2 text-xs font-semibold sm:text-sm"
          >
            <Camera aria-hidden="true" className="size-4" /> {active + 1} /{" "}
            {images.length}
          </span>
          {images.length > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setActive((i) => (i + images.length - 1) % images.length)
                }
                className="grid size-10 place-items-center rounded-full bg-white/20 transition hover:bg-white/35"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setActive((i) => (i + 1) % images.length)}
                className="grid size-10 place-items-center rounded-full bg-white/20 transition hover:bg-white/35"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Photo ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className="h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 border-transparent bg-slate-900 transition hover:border-brand-400 aria-pressed:border-brand-500"
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

const tabs = [
  "Vehicle",
  "Specifications",
  "Location & Inspection",
  "Documents",
  "Pricing",
  "Schedule",
] as const;

const fmt = (d?: string | null, time = false) =>
  d
    ? new Date(d).toLocaleString("en-IN", {
        dateStyle: "medium",
        ...(time ? { timeStyle: "short" as const } : {}),
        timeZone: "Asia/Kolkata",
      })
    : "";

function Field({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  if (value === undefined || value === null || value === "") return null;
  return (
    <div className="border-t border-slate-100 py-3">
      <dt className="text-xs font-semibold text-slate-500">{label}</dt>
      <dd className="mt-1 wrap-break-word text-sm font-bold text-brand-950">
        {value}
      </dd>
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <dl className="mt-4 grid grid-cols-2 gap-x-4 sm:grid-cols-3">{children}</dl>
  );
}

const DOCS = [
  { key: "rcBook", label: "RC Book" },
  { key: "insurance", label: "Insurance" },
  { key: "noc", label: "NOC" },
  { key: "financeAuth", label: "Finance Company Authorization" },
  { key: "inspectionReports", label: "Inspection Reports" },
  { key: "otherDocuments", label: "Other Documents" },
] as const;

function VehicleTabs({ auction }: { auction: AuctionDetail }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Vehicle");
  const v = auction.vehicle;
  const p = auction.pricing;
  const i = auction.inspection;
  const s = auction.schedule;
  const money = (n: number) => (n > 0 ? formatRupees(n) : "");

  return (
    <section
      aria-label="Auction details"
      className="min-w-0 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7"
    >
      <div
        role="tablist"
        className="flex gap-1 overflow-x-auto border-b border-slate-200"
      >
        {tabs.map((name) => (
          <button
            key={name}
            role="tab"
            type="button"
            aria-selected={tab === name}
            onClick={() => setTab(name)}
            className="shrink-0 border-b-2 border-transparent px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:text-brand-700 aria-selected:border-brand-600 aria-selected:text-brand-700"
          >
            {name}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === "Vehicle" && (
          <>
            <Grid>
              <Field label="Auction ID" value={auction.auctionNo} />
              <Field label="Model year" value={v.year} />
              <Field label="Make" value={v.brand} />
              <Field label="Model" value={v.model} />
              <Field label="Body style" value={v.category} />
              <Field label="Registered in" value={v.registrationState} />
              <Field label="RTO code" value={v.rtoCode} />
              <Field label="Seller" value={auction.company} />
            </Grid>
            {v.description && (
              <p className="mt-4 whitespace-pre-line text-sm text-slate-700">
                {v.description}
              </p>
            )}
          </>
        )}

        {tab === "Specifications" && (
          <Grid>
            <Field label="Fuel type" value={v.fuelType} />
            <Field label="Transmission" value={v.transmission} />
            <Field label="Ownership" value={v.ownership} />
            <Field label="KM driven" value={v.kmDriven} />
            <Field label="Colour" value={v.color} />
            <Field label="Engine capacity" value={v.engineCapacity} />
            <Field label="Condition" value={v.condition} />
            <Field label="Insurance status" value={v.insuranceStatus} />
            <Field label="Insurance expiry" value={fmt(v.insuranceExpiry)} />
            <Field label="Battery" value={v.batteryCondition} />
            <Field label="Tyres" value={v.tyreCondition} />
          </Grid>
        )}

        {tab === "Location & Inspection" && (
          <Grid>
            <Field label="Location" value={auction.location} />
            <Field label="Inspection available" value={i.available} />
            <Field label="Inspection from" value={fmt(i.startDate)} />
            <Field label="Inspection until" value={fmt(i.endDate)} />
            <Field
              label="Daily timing"
              value={i.from && i.to ? `${i.from} – ${i.to}` : ""}
            />
          </Grid>
        )}

        {tab === "Documents" && (
          <ul className="mt-4 divide-y divide-slate-100">
            {DOCS.map(({ key, label }) => (
              <li
                key={key}
                className="flex items-center justify-between py-3 text-sm font-semibold text-brand-950"
              >
                {label}
                {auction.documents[key] ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-600">
                    <Check aria-hidden="true" className="size-5" /> Available
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-red-600">
                    <X aria-hidden="true" className="size-5" /> Not available
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        {tab === "Pricing" && (
          <Grid>
            <Field label="Starting bid" value={money(p.startingBid)} />
            <Field label="Bid increment" value={money(p.bidIncrement)} />
            <Field label="Security deposit" value={money(p.securityDeposit)} />
            <Field label="Buyer fee" value={money(p.buyerFee)} />
            <Field label="GST rate" value={p.gstRate} />
            <Field label="Payment deadline" value={p.paymentDeadline} />
          </Grid>
        )}

        {tab === "Schedule" && (
          <>
            <Grid>
              <Field label="Auction type" value={s.auctionType} />
              <Field label="Starts" value={fmt(auction.opensAt, true)} />
              <Field label="Ends" value={fmt(auction.endsAt, true)} />
              <Field label="Auto extension" value={s.autoExtension} />
              <Field label="Extension minutes" value={s.extensionMinutes} />
              <Field label="Max extensions" value={s.maxExtensions} />
            </Grid>
            {auction.terms && (
              <div className="mt-4 border-t border-slate-100 pt-3">
                <h3 className="text-xs font-semibold text-slate-500">Terms</h3>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-700">
                  {auction.terms}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function VehicleListing({ auction }: { auction: AuctionDetail }) {
  return (
    <div className="bg-slate-50">
      <div className="border-b border-brand-100 bg-white">
        <div className="container-page py-7 sm:py-10">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-brand-950 sm:text-5xl">
            {auction.name}
          </h1>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-4 text-brand-600" />
              {auction.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 aria-hidden="true" className="size-4 text-brand-600" />
              {auction.company}
            </span>
          </div>
        </div>
      </div>
      <div className="container-page grid items-start gap-5 py-6 sm:gap-7 sm:py-9 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <VehicleGallery name={auction.name} images={auction.gallery} />
        <aside
          aria-labelledby="auction-summary-title"
          className="min-w-0 overflow-hidden rounded-2xl bg-brand-950 text-white shadow-lg lg:sticky lg:top-32 lg:row-span-2"
        >
          <div className="border-b border-white/15 p-5 sm:p-6">
            <h2
              id="auction-summary-title"
              className="flex items-center gap-2 text-lg font-bold"
            >
              <Gavel aria-hidden="true" className="size-5 text-brand-300" />{" "}
              Auction summary
            </h2>
            <dl className="mt-5 grid grid-cols-1 gap-3">
              <div>
                <dt className="text-xs font-semibold text-blue-200">
                  Starting bid
                </dt>
                <dd className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">
                  {formatRupees(auction.pricing.startingBid)}
                </dd>
              </div>
              {auction.pricing.bidIncrement > 0 && (
                <div>
                  <dt className="text-xs font-semibold text-blue-200">
                    Bid increment
                  </dt>
                  <dd className="mt-1 text-lg font-bold tabular-nums">
                    {formatRupees(auction.pricing.bidIncrement)}
                  </dd>
                </div>
              )}
              {auction.pricing.securityDeposit > 0 && (
                <div>
                  <dt className="text-xs font-semibold text-blue-200">
                    Security deposit
                  </dt>
                  <dd className="mt-1 text-lg font-bold tabular-nums">
                    {formatRupees(auction.pricing.securityDeposit)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <div className="p-5 sm:p-6">
            <p className="flex items-center gap-2 text-xs font-semibold text-blue-200">
              <Clock aria-hidden="true" className="size-4" />{" "}
              {auction.status === "Upcoming"
                ? "Scheduled opening"
                : "Time remaining"}
            </p>
            {auction.status === "Upcoming" && auction.opensAt ? (
              <time
                dateTime={auction.opensAt}
                className="mt-1 block text-2xl font-bold"
              >
                {formatOpeningDate(auction.opensAt)}
              </time>
            ) : auction.status === "Ended" ? (
              <span className="mt-1 block text-2xl font-bold">
                Auction ended
              </span>
            ) : (
              <AuctionCountdown
                endsAt={auction.endsAt ?? undefined}
                className="mt-1 block font-mono text-2xl font-bold tabular-nums sm:text-3xl"
              />
            )}
          </div>
        </aside>
        <VehicleTabs auction={auction} />
      </div>
    </div>
  );
}

export default function VehicleDetail() {
  const { id } = useParams();
  const { auction, loading } = useAuction(id);

  if (loading) {
    return (
      <section className="container-page py-16">
        <p className="text-slate-600">Loading auction…</p>
      </section>
    );
  }

  if (auction) return <VehicleListing key={auction.id} auction={auction} />;

  return (
    <section className="container-page py-16">
      <h1 className="text-3xl font-extrabold text-brand-950">
        Auction not found
      </h1>
      <p className="mt-2 text-slate-600">
        This vehicle isn’t listed in the catalog.
      </p>
      <Link
        to="/vehicles"
        className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> Browse auctions
      </Link>
    </section>
  );
}
