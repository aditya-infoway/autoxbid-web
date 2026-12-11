import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import type { ReactNode } from "react";
import {
  ArrowLeft, ArrowUpRight, BatteryCharging, Building2, CalendarClock, CalendarDays, CarFront,
  ChevronRight, CircleCheck, CircleDot, CircleMinus, ClipboardCheck, ClipboardList, Clock, Cog,
  FileBadge, FileKey, FileText, FolderOpen, Fuel, Gauge, Gavel, Hash, IndianRupee, Landmark,
  MapPin, Paintbrush, Receipt, SearchCheck, Settings2, Shield, Tag, Timer, UserRound, Wallet, Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import AuctionBid from "@/components/common/AuctionBid";
import { LoadingState } from "@/components/common/LoadingState";
import VehicleGallery from "@/components/common/VehicleGallery";
import AuctionCountdown from "@/components/home/AuctionCountdown";
import { useAuction } from "@/hooks/useAuction";
import { formatRupees } from "@/lib/auctions";
import type { AuctionDetail } from "@/lib/auctions";
import HeartButton from "@/components/common/HeartButton";

const detailSections = [
  { id: "vehicle-overview", title: "Vehicle overview", icon: CarFront, tone: "bg-brand-100 text-brand-800" },
  { id: "vehicle-specifications", title: "Specifications", icon: Settings2, tone: "bg-indigo-100 text-indigo-900" },
  { id: "vehicle-inspection", title: "Location & inspection", icon: ClipboardCheck, tone: "bg-teal-100 text-teal-900" },
  { id: "vehicle-documents", title: "Documents", icon: FolderOpen, tone: "bg-amber-100 text-amber-900" },
  { id: "vehicle-pricing", title: "Pricing & fees", icon: IndianRupee, tone: "bg-emerald-100 text-emerald-900" },
  { id: "vehicle-schedule", title: "Auction schedule", icon: CalendarClock, tone: "bg-rose-100 text-rose-900" },
] as const;

type SectionId = (typeof detailSections)[number]["id"];
type Field = { label: string; value?: string | number | null; icon: LucideIcon };

function fmt(value?: string | null, includeTime = false) {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    ...(includeTime ? { timeStyle: "short" as const } : {}),
    timeZone: "Asia/Kolkata",
  });
}

function money(amount: number) {
  return amount > 0 ? formatRupees(amount) : undefined;
}

function DetailFields({ fields }: { fields: Field[] }) {
  const visible = fields.filter(({ value }) => value !== undefined && value !== null && value !== "");
  if (!visible.length) return <p className="text-sm text-slate-600">Details haven’t been provided for this section.</p>;

  return (
    <dl className="grid gap-1.5 min-[480px]:grid-cols-2">
      {visible.map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex min-w-0 items-start gap-2.5 rounded-xl border border-brand-100/65 bg-brand-50/45 p-2.5">
          <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-700" />
          <div className="min-w-0">
            <dt className="text-xs leading-4 font-semibold text-slate-600">{label}</dt>
            <dd className="mt-0.5 text-sm leading-5 font-bold wrap-anywhere text-brand-950">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function DetailSection({ sectionId, children }: { sectionId: SectionId; children: ReactNode }) {
  const section = detailSections.find(({ id }) => id === sectionId)!;
  const Icon = section.icon;
  return (
    <TabPanel>
      <section aria-labelledby={sectionId + "-title"} className="min-w-0 rounded-2xl border border-brand-100 bg-white shadow-sm">
        <header className="flex items-center gap-3 border-b border-slate-100 p-4 sm:px-5">
          <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${section.tone}`}><Icon aria-hidden="true" className="size-4" /></span>
          <h3 id={sectionId + "-title"} className="text-base leading-tight font-extrabold text-brand-950 sm:text-lg">{section.title}</h3>
        </header>
        <div className="p-3 sm:p-4">{children}</div>
      </section>
    </TabPanel>
  );
}

const documents = [
  { key: "rcBook", label: "RC Book", icon: FileBadge },
  { key: "insurance", label: "Insurance", icon: Shield },
  { key: "noc", label: "NOC", icon: FileKey },
  { key: "financeAuth", label: "Finance Company Authorization", icon: Landmark },
  { key: "inspectionReports", label: "Inspection Reports", icon: SearchCheck },
  { key: "otherDocuments", label: "Other Documents", icon: FileText },
] as const;

function VehicleDetails({ auction }: { auction: AuctionDetail }) {
  const { vehicle, pricing, inspection, schedule } = auction;

  return (
    <section aria-labelledby="lot-details-title" className="min-w-0 md:col-span-2">
      <h2 id="lot-details-title" className="mb-3 text-xl font-extrabold tracking-tight text-brand-950 sm:mb-4 sm:text-2xl">Vehicle & auction details</h2>
      <TabGroup className="grid items-start gap-4 lg:grid-cols-[14.5rem_minmax(0,1fr)]">
        <TabList aria-label="Vehicle detail sections" className="grid min-w-0 grid-cols-1 gap-1 rounded-2xl border border-brand-100 bg-white p-2 shadow-sm min-[448px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-1">
          {detailSections.map(({ id, title, icon: Icon, tone }) => (
            <Tab
              key={id}
              className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-bold text-brand-950 hover:bg-brand-50 data-selected:bg-brand-100"
            >
              <span className={`grid size-7 shrink-0 place-items-center rounded-lg ${tone}`}><Icon aria-hidden="true" className="size-3.5" /></span>
              <span className="leading-tight whitespace-nowrap">{title}</span>
              <ChevronRight aria-hidden="true" className="ml-auto hidden size-3.5 shrink-0 text-brand-700 lg:block" />
            </Tab>
          ))}
        </TabList>

        <TabPanels className="min-w-0">
          <DetailSection sectionId="vehicle-overview">
            <DetailFields fields={[
              { label: "Auction ID", value: auction.auctionNo, icon: Hash },
              { label: "Model year", value: vehicle.year, icon: CalendarDays },
              { label: "Make", value: vehicle.brand, icon: Tag },
              { label: "Model", value: vehicle.model, icon: CarFront },
              { label: "Body style", value: vehicle.category, icon: CarFront },
              { label: "Registered in", value: vehicle.registrationState, icon: MapPin },
              { label: "RTO code", value: vehicle.rtoCode, icon: FileBadge },
              { label: "Seller", value: auction.company, icon: Building2 },
            ]} />
            {vehicle.description && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border-l-2 border-brand-400 bg-brand-50 px-3 py-3">
                <ClipboardList aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-700" />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-brand-950">Seller notes</h4>
                  <p className="mt-1 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-slate-700">{vehicle.description}</p>
                </div>
              </div>
            )}
          </DetailSection>

          <DetailSection sectionId="vehicle-specifications">
            <DetailFields fields={[
              { label: "Fuel type", value: vehicle.fuelType, icon: Fuel },
              { label: "Transmission", value: vehicle.transmission, icon: Settings2 },
              { label: "Ownership", value: vehicle.ownership, icon: UserRound },
              { label: "KM driven", value: vehicle.kmDriven, icon: Gauge },
              { label: "Colour", value: vehicle.color, icon: Paintbrush },
              { label: "Engine capacity", value: vehicle.engineCapacity, icon: Cog },
              { label: "Condition", value: vehicle.condition, icon: Wrench },
              { label: "Insurance status", value: vehicle.insuranceStatus, icon: Shield },
              { label: "Insurance expiry", value: fmt(vehicle.insuranceExpiry), icon: CalendarClock },
              { label: "Battery", value: vehicle.batteryCondition, icon: BatteryCharging },
              { label: "Tyres", value: vehicle.tyreCondition, icon: CircleDot },
            ]} />
          </DetailSection>

          <DetailSection sectionId="vehicle-inspection">
            <DetailFields fields={[
              { label: "Location", value: auction.location, icon: MapPin },
              { label: "Inspection available", value: inspection.available, icon: ClipboardCheck },
              { label: "Inspection from", value: fmt(inspection.startDate), icon: CalendarDays },
              { label: "Inspection until", value: fmt(inspection.endDate), icon: CalendarClock },
              { label: "Daily timing", value: inspection.from && inspection.to ? `${inspection.from} – ${inspection.to}` : undefined, icon: Clock },
            ]} />
          </DetailSection>

          <DetailSection sectionId="vehicle-documents">
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {documents.map(({ key, label, icon: Icon }) => {
                const available = auction.documents?.[key];
                const StatusIcon = available ? CircleCheck : CircleMinus;
                return (
                  <li key={key} className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-brand-100/65 p-2.5">
                    <span className="inline-flex min-w-0 items-center gap-2 text-sm font-bold text-brand-950"><Icon aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> {label}</span>
                    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold ${available ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                      <StatusIcon aria-hidden="true" className="size-3.5" /> {available ? "Available" : "Not available"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </DetailSection>

          <DetailSection sectionId="vehicle-pricing">
            <DetailFields fields={[
              { label: "Starting bid", value: money(pricing.startingBid), icon: Gavel },
              { label: "Bid increment", value: money(pricing.bidIncrement), icon: ArrowUpRight },
              { label: "Security deposit", value: money(pricing.securityDeposit), icon: Landmark },
              { label: "Buyer fee", value: money(pricing.buyerFee), icon: Wallet },
              { label: "GST rate", value: pricing.gstRate, icon: Receipt },
              { label: "Payment deadline", value: pricing.paymentDeadline, icon: CalendarClock },
            ]} />
          </DetailSection>

          <DetailSection sectionId="vehicle-schedule">
            <DetailFields fields={[
              { label: "Auction type", value: schedule.auctionType, icon: Gavel },
              { label: "Starts", value: fmt(auction.opensAt, true), icon: CalendarDays },
              { label: "Ends", value: fmt(auction.endsAt, true), icon: CalendarClock },
              { label: "Auto extension", value: schedule.autoExtension, icon: Timer },
              { label: "Extension minutes", value: schedule.extensionMinutes, icon: Clock },
              { label: "Max extensions", value: schedule.maxExtensions, icon: Hash },
            ]} />
            {auction.terms && (
              <div className="mt-3 rounded-xl bg-brand-50 p-3">
                <h4 className="flex items-center gap-2 text-sm font-bold text-brand-950"><FileText aria-hidden="true" className="size-4 text-brand-700" /> Auction terms</h4>
                <p className="mt-1.5 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-slate-700">{auction.terms}</p>
              </div>
            )}
          </DetailSection>
        </TabPanels>
      </TabGroup>
    </section>
  );
}

function VehicleListing({ auction }: { auction: AuctionDetail }) {
  const { vehicle, pricing, status, opensAt, endsAt } = auction;
  const upcoming = status === "Upcoming";
  const ended = status === "Ended";
  const availableOpening = fmt(opensAt, true);
  const facts = [
    { label: "Model year", value: vehicle.year, icon: CalendarDays },
    { label: "Fuel type", value: vehicle.fuelType, icon: Fuel },
    { label: "Transmission", value: vehicle.transmission, icon: Settings2 },
    { label: "KM driven", value: vehicle.kmDriven, icon: Gauge },
  ].filter(({ value }) => value !== undefined && value !== null && value !== "");

  const amounts = [
    { label: "Bid increment", value: pricing.bidIncrement, icon: ArrowUpRight },
    { label: "Security deposit", value: pricing.securityDeposit, icon: Landmark },
  ].filter(({ value }) => value > 0);

  return (
    <div className="bg-brand-50/50 py-4 sm:py-8">
      <div className="container-page">
        <header className="overflow-hidden rounded-2xl border border-brand-100 border-l-4 border-l-accent-500 bg-white px-4 py-5 shadow-sm sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${ended ? "bg-slate-100 text-slate-700" : upcoming ? "bg-brand-100 text-brand-900" : "bg-emerald-100 text-emerald-900"}`}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> {status}
            </span>
            {auction.auctionNo && <span className="text-xs font-semibold wrap-anywhere text-slate-600">Auction {auction.auctionNo}</span>}
          </div>
          <div className="mt-3 flex items-start justify-between gap-3">
            <h1 className="text-2xl leading-tight font-extrabold tracking-tight wrap-anywhere text-brand-950 sm:text-4xl">{auction.name}</h1>
            <HeartButton
              className="grid size-11 shrink-0 place-items-center border border-brand-100 bg-brand-50 !p-0"
              auction={{
                id: auction.id,
                name: auction.name,
                brand: vehicle.brand ?? "",
                type: vehicle.category ?? "",
                company: auction.company,
                location: auction.location,
                startingBid: pricing.startingBid,
                endsAt: endsAt ?? "",
                opensAt: opensAt ?? undefined,
                status: ended ? "Live" : upcoming ? "Upcoming" : "Live",
                image: auction.gallery?.[0] ?? "",
              }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            {auction.location && <span className="inline-flex min-w-0 items-start gap-1.5 wrap-anywhere"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-700" />{auction.location}</span>}
            {auction.company && <span className="inline-flex min-w-0 items-start gap-1.5 wrap-anywhere"><Building2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-700" />{auction.company}</span>}
          </div>
        </header>

        <div className="mt-4 grid items-start gap-4 sm:mt-6 sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.64fr)] lg:grid-cols-[minmax(0,1fr)_minmax(19rem,0.48fr)]">
          <VehicleGallery name={auction.name} images={auction.gallery} />
          <aside aria-labelledby="auction-summary-title" className="min-w-0 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
            <div className="border-b border-white/15 bg-linear-to-br from-brand-950 to-brand-700 p-4 text-white sm:p-5">
              <h2 id="auction-summary-title" className="flex items-center gap-2 text-base font-extrabold text-white">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/15 text-blue-100"><Gavel aria-hidden="true" className="size-4" /></span>
                Auction summary
              </h2>
            </div>
            <dl className="divide-y divide-slate-100 px-4 sm:px-5">
              <div className="py-5">
                <dt className="flex items-center gap-2 text-sm font-semibold text-slate-600"><IndianRupee aria-hidden="true" className="size-4 text-brand-700" /> Starting bid</dt>
                <dd className="mt-1 text-3xl leading-none font-extrabold wrap-anywhere text-brand-950 tabular-nums sm:text-4xl">{formatRupees(pricing.startingBid)}</dd>
              </div>
              {amounts.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">
                  <dt className="flex items-center gap-2 text-sm text-slate-600"><Icon aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> {label}</dt>
                  <dd className="text-sm font-bold text-brand-950 tabular-nums">{formatRupees(value)}</dd>
                </div>
              ))}
            </dl>
            <div className="mx-4 mt-2 mb-4 rounded-xl border border-brand-100 bg-brand-50 p-4 text-brand-950 sm:mx-5 sm:mb-5">
              <p className="flex items-center gap-2 text-xs font-semibold text-brand-700"><Clock aria-hidden="true" className="size-4" /> {upcoming ? "Scheduled opening" : ended ? "Auction status" : "Time remaining"}</p>
              {upcoming && opensAt && availableOpening ? (
                <time dateTime={opensAt} className="mt-2 block text-base leading-6 font-bold">{availableOpening} IST</time>
              ) : upcoming || ended ? (
                <span className="mt-2 block text-base font-bold">{ended ? "Auction ended" : "Opening time unavailable"}</span>
              ) : (
                <AuctionCountdown endsAt={endsAt ?? undefined} className="mt-2 block font-mono text-xl font-bold tabular-nums sm:text-2xl" />
              )}
            </div>
            <AuctionBid name={auction.name} status={status} opensAt={opensAt} endsAt={endsAt} minimum={pricing.startingBid} increment={pricing.bidIncrement} />
          </aside>

          {facts.length > 0 && (
            <section aria-label="Vehicle highlights" className="min-w-0 rounded-2xl border border-brand-100 bg-white p-3 shadow-sm sm:p-4 md:col-span-2">
              <dl className="grid grid-cols-2 gap-2 min-[640px]:grid-cols-4">
                {facts.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="min-w-0 rounded-lg bg-brand-50/75 px-2.5 py-3 sm:px-3">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"><Icon aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> {label}</dt>
                    <dd className="mt-1.5 text-sm font-bold wrap-anywhere text-brand-950">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <VehicleDetails auction={auction} />
        </div>
      </div>
    </div>
  );
}

export default function VehicleDetail() {
  const { id } = useParams();
  const { auction, loading, error, retry } = useAuction(id);

  if (loading) {
    return <section className="container-page grid min-h-64 place-items-center py-10"><LoadingState label="Loading auction…" /></section>;
  }

  if (auction) return <VehicleListing key={auction.id} auction={auction} />;

  return (
    <section className="bg-brand-50/50 py-8 sm:py-14">
      <div className="container-page">
        <div className="mx-auto max-w-xl rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-8">
          <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><CarFront aria-hidden="true" className="size-5" /></span>
          <h1 className="mt-4 text-2xl font-extrabold text-brand-950 sm:text-3xl">{error ? "Auction details unavailable" : "Auction not found"}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{error ? "We couldn’t load the details right now. Try again in a moment." : "This vehicle isn’t listed in the catalogue."}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {error && <button type="button" onClick={retry} className="min-h-11 rounded-xl bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700">Try again</button>}
            <Link to="/vehicles" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-200 px-4 text-sm font-bold text-brand-700 hover:bg-brand-50">
              <ArrowLeft aria-hidden="true" className="size-4" /> Browse auctions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
