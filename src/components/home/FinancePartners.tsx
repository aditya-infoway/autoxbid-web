import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCarousel } from "./useCarousel";

const banks = [
  ["HDFC Bank", "hdfc-bank"],
  ["ICICI Bank", "icici-bank"],
  ["Axis Bank", "axis-bank"],
  ["Kotak Mahindra Bank", "kotak-mahindra-bank"],
  ["State Bank of India", "state-bank-of-india"],
  ["Bank of Baroda", "bank-of-baroda"],
];

export default function FinancePartners({ strip = false }: { strip?: boolean }) {
  const { index, last, move, isVisible, style, onTouchStart, onTouchEnd } = useCarousel(banks.length, 5);
  const direction = useRef(1);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!playing || hovered || last === 0) return;
    const timer = window.setTimeout(() => {
      if (index === last) direction.current = -1;
      if (index === 0) direction.current = 1;
      move(direction.current);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, index, last, move]);

  return (
    <section id="finance-partners" aria-labelledby="finance-partners-title" className={strip ? "border-b border-brand-100 bg-white py-8 sm:py-10" : "border-y border-brand-100 bg-brand-50 py-10 sm:py-14"}>
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="finance-partners-title" className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">{strip ? "Banks and Finance Brands" : "Finance Partners"}</h2>
            <p className="mt-2 text-sm text-slate-600">Explore bank brands as you plan your vehicle financing.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous bank logo" disabled={index === 0} onClick={() => { setPlaying(false); move(-1); }} className="carousel-button"><ChevronLeft aria-hidden="true" className="size-5" /></button>
            <button type="button" aria-label={playing ? "Pause bank logo carousel" : "Play bank logo carousel"} onClick={() => setPlaying(!playing)} className="carousel-button">{playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}</button>
            <button type="button" aria-label="Next bank logo" disabled={index === last} onClick={() => { setPlaying(false); move(1); }} className="carousel-button"><ChevronRight aria-hidden="true" className="size-5" /></button>
          </div>
        </div>
        <div className="carousel-viewport mt-5" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onTouchStart={onTouchStart} onTouchEnd={(event) => { if (onTouchEnd(event)) setPlaying(false); }}>
          <ul style={style} className="carousel-track" aria-label="Bank logos">
            {banks.map(([name, id], item) => (
              <li key={id} inert={!isVisible(item)} className={strip ? "grid h-24 min-w-0 place-items-center border-y border-brand-100 px-3 sm:h-28" : "grid h-24 min-w-0 place-items-center rounded-xl border border-brand-100 bg-white p-2.5 shadow-sm sm:h-28 sm:p-3"}>
                <img src={`${import.meta.env.BASE_URL}banks/${id}.svg`} alt={name} className="h-16 w-full max-w-44 object-contain sm:h-[4.75rem]" />
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-2 text-xs text-slate-600">Bank logos are shown for reference. Financing relationships have yet to be confirmed.</p>
      </div>
    </section>
  );
}
