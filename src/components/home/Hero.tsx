import { useEffect, useState } from "react";
import { ArrowDownRight, Pause, Play, Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import SearchableFilter from "./SearchableFilter";

const heroImages = [
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop",
];

const fields = [
  { name: "type", label: "Vehicle type", placeholder: "Any type", options: ["Coupe", "Sedan"] },
  { name: "brand", label: "Brand", placeholder: "Any brand", options: ["Audi", "BMW", "Ford", "Mercedes-AMG", "Porsche"] },
  { name: "location", label: "Location", placeholder: "Any location", options: ["Austin, TX", "Los Angeles, CA", "Miami, FL", "New York, NY", "Seattle, WA"] },
  { name: "status", label: "Auction status", placeholder: "Any status", options: ["Live", "Ending Soon", "Upcoming"] },
];

function AuctionSearch({ filters, onSearch }: { filters: URLSearchParams; onSearch: (filters: URLSearchParams) => void }) {
  return (
    <form
      className="mt-7 max-w-xl rounded-2xl bg-white p-4 text-slate-950 shadow-2xl shadow-black/30 sm:p-6"
      onSubmit={(event) => {
        event.preventDefault();
        const next = new URLSearchParams();
        new FormData(event.currentTarget).forEach((value, key) => {
          if (typeof value === "string" && value) next.set(key, value);
        });
        onSearch(next);
        document.getElementById("live-auctions")?.scrollIntoView();
      }}
    >
      <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">Find your next vehicle</h2>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {fields.map(({ name, label, placeholder, options }) => (
          <SearchableFilter key={name} name={name} label={label} placeholder={placeholder} options={options} defaultValue={filters.get(name) ?? ""} />
        ))}
      </div>
      <button type="submit" className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700 active:scale-[0.99]">
        <Search aria-hidden="true" className="size-4" /> Search auctions
      </button>
    </form>
  );
}

export default function Hero() {
  const [filters, setFilters] = useSearchParams();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % heroImages.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="home" className="relative isolate overflow-hidden bg-brand-950 text-white">
      <div aria-hidden="true" className="absolute inset-0">
        {heroImages.map((image, index) => (
          <img key={image} src={image} alt="" fetchPriority={index === 0 ? "high" : "low"} className={`absolute inset-0 h-full w-full object-cover object-[58%_center] motion-safe:transition-opacity motion-safe:duration-700 ${active === index ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-linear-to-r from-brand-950 via-brand-950/85 to-brand-950/15" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-950/90 to-transparent" />
      </div>
      <div className="container-page relative pb-24 pt-12 sm:pt-16 lg:pb-28 lg:pt-20">
        <div className="max-w-xl">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-100">
            <span className="h-0.5 w-6 bg-accent-500" /> Online vehicle auctions
          </p>
          <h1 className="text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Bid. Win. <span className="text-blue-200">Drive.</span>
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-blue-50 sm:text-lg">From weekend classics to your next daily driver, find a vehicle worth bidding on.</p>
          <AuctionSearch key={filters.toString()} filters={filters} onSearch={(next) => setFilters(next, { preventScrollReset: true })} />
        </div>
        <div className="absolute bottom-5 left-4 right-4 flex items-center justify-between gap-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
          <a href="#live-auctions" className="inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-blue-200 sm:text-sm">
            Explore auctions <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
          <div className="flex items-center gap-1" aria-label="Banner slides">
            {heroImages.map((image, index) => (
              <button key={image} type="button" onClick={() => { setActive(index); setPaused(true); }} aria-label={`Show slide ${index + 1}`} aria-pressed={active === index} className="grid h-9 w-6 place-items-center rounded-md sm:w-8">
                <span className={`h-1.5 rounded-full ${active === index ? "w-5 bg-white" : "w-2 bg-white/55"}`} />
              </button>
            ))}
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="ml-1 grid size-9 place-items-center rounded-full border border-white/40 bg-brand-950/50 hover:bg-brand-700">
              {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
