import { useEffect, useState } from "react";
import { ArrowDownRight, Pause, Play, Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import SearchableFilter from "./SearchableFilter";

const heroImages = [
  { file: "live-auction", label: "Live auction" },
  { file: "bid-activity", label: "Bid activity" },
  { file: "collector-auction", label: "Collector auction" },
  { file: "timed-auction", label: "Timed auction" },
  { file: "winning-bid", label: "Winning bid" },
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
      className="w-full max-w-xl rounded-2xl bg-white p-4 text-slate-950 shadow-xl shadow-black/20 sm:p-6"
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
      <div className="mt-4 grid gap-3 min-[360px]:grid-cols-2">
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
    <section id="home" className="relative isolate overflow-hidden bg-[#060f1e] text-white">
      <div className="container-page pt-9 sm:pt-12 lg:grid lg:min-h-[clamp(35rem,33.333vw,42rem)] lg:content-center lg:pb-20 lg:pt-14">
        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-[min(46%,34rem)]">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-100 sm:mb-4">
            <span aria-hidden="true" className="h-0.5 w-6 bg-accent-500" /> Online vehicle auctions
          </p>
          <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-none tracking-[-0.055em] lg:text-[clamp(3.5rem,5.2vw,4.5rem)]">
            Bid. Win. <span className="text-blue-200">Drive.</span>
          </h1>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-blue-50 sm:text-lg lg:mt-4">Explore live auctions and upcoming lots to find your next vehicle.</p>
        </div>
        <div aria-hidden="true" className="pointer-events-none relative -mx-4 mt-2 aspect-[2/1] sm:mx-auto sm:w-full sm:max-w-xl lg:absolute lg:top-1/2 lg:right-0 lg:left-[8%] lg:-z-10 lg:mt-0 lg:aspect-[3/1] lg:w-auto lg:max-w-[135rem] lg:-translate-y-1/2">
          {heroImages.map(({ file }, index) => (
            <picture key={file}>
              <source media="(min-width: 64rem)" srcSet={`${import.meta.env.BASE_URL}banners/${file}.webp`} />
              <img
                src={`${import.meta.env.BASE_URL}banners/${file}-mobile.webp`}
                alt=""
                fetchPriority={index === 0 ? "high" : "low"}
                className={`absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-safe:duration-700 ${active === index ? "opacity-100" : "opacity-0"}`}
              />
            </picture>
          ))}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#060f1e,transparent_12%_92%,#060f1e)] lg:bg-[linear-gradient(to_bottom,#060f1e,transparent_13%_86%,#060f1e),linear-gradient(to_right,#060f1e_0%,transparent_41%)]" />
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:mt-7 lg:max-w-[min(46%,34rem)]">
          <AuctionSearch key={filters.toString()} filters={filters} onSearch={(next) => setFilters(next, { preventScrollReset: true })} />
        </div>
      </div>
      <div className="container-page relative pb-4 pt-3 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0">
        <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-x-2 gap-y-1 lg:max-w-none">
          <a href="#live-auctions" className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-white transition hover:text-blue-200 sm:gap-2 sm:text-sm">
            Explore auctions <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
          <div className="flex items-center" role="group" aria-label="Banner slides">
            {heroImages.map(({ file, label }, index) => (
              <button key={file} type="button" onClick={() => { setActive(index); setPaused(true); }} aria-label={`Show ${label.toLowerCase()} banner`} aria-pressed={active === index} className="grid h-11 w-6 place-items-center rounded-md sm:w-8">
                <span className={`h-1.5 rounded-full ${active === index ? "w-5 bg-white" : "w-2 bg-white/55"}`} />
              </button>
            ))}
            <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play slideshow" : "Pause slideshow"} className="ml-1 grid size-10 place-items-center rounded-full border border-white/40 bg-brand-950/70 hover:bg-brand-700">
              {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
