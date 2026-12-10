import { Camera, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import type { PointerEvent } from "react";
import "./VehicleGallery.css";

function PhotoPlaceholder({ message }: { message?: string }) {
  return (
    <span className="grid size-full place-content-center justify-items-center gap-2 bg-slate-900 text-xs text-slate-200">
      <Camera aria-hidden="true" className="size-5" />
      {message}
    </span>
  );
}

function MainPhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  function trackPointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, (event.clientX - left) / width * 100));
    const y = Math.max(0, Math.min(100, (event.clientY - top) / height * 100));
    event.currentTarget.style.setProperty("--photo-zoom-x", `${x}%`);
    event.currentTarget.style.setProperty("--photo-zoom-y", `${y}%`);
  }

  if (failed) return <PhotoPlaceholder message="Photo unavailable" />;

  return (
    <button
      type="button"
      aria-label="Zoom vehicle photo"
      aria-pressed={zoomed}
      className="vehicle-photo-zoom relative block size-full overflow-hidden focus-visible:outline-offset-[-4px]"
      onPointerMove={trackPointer}
      onClick={(event) => {
        if (event.detail > 0 && window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        setZoomed((current) => !current);
      }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        onError={() => setFailed(true)}
        className="vehicle-photo-zoom__image size-full object-contain"
      />
    </button>
  );
}

function Thumbnail({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <PhotoPlaceholder /> : (
    <img src={src} alt="" loading="lazy" draggable={false} onError={() => setFailed(true)} className="size-full object-cover" />
  );
}

const photoArrow = "grid size-10 shrink-0 place-items-center rounded-xl border border-white/25 bg-slate-950/75 text-white hover:bg-brand-700 sm:size-11";

export default function VehicleGallery({ name, images }: { name: string; images: string[] }) {
  const [active, setActive] = useState(0);
  const photos = [...new Set((images ?? []).filter(Boolean))];

  function step(direction: number) {
    setActive((index) => (index + direction + photos.length) % photos.length);
  }

  return (
    <section aria-labelledby="vehicle-gallery-title" className="min-w-0 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
        <h2 id="vehicle-gallery-title" className="flex min-w-0 items-center gap-2 text-sm font-extrabold text-brand-950 sm:text-base">
          <Camera aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> Vehicle photos
        </h2>
        {photos.length > 0 && (
          <span aria-live="polite" className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-800 tabular-nums">{active + 1} / {photos.length}</span>
        )}
      </div>
      {photos.length === 0 ? (
        <div className="grid aspect-video place-content-center justify-items-center gap-2 bg-brand-50 text-sm text-slate-600">
          <Camera aria-hidden="true" className="size-6 text-brand-700" /> No photos uploaded
        </div>
      ) : (
        <>
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-950 sm:aspect-video">
            <MainPhoto key={photos[active]} src={photos[active]} alt={`${name} — photo ${active + 1}`} />
            {photos.length > 1 && (
              <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-4">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={photoArrow + " pointer-events-auto"}><ChevronLeft aria-hidden="true" className="size-5" /></button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} className={photoArrow + " pointer-events-auto"}><ChevronRight aria-hidden="true" className="size-5" /></button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-100 bg-brand-50/45 px-3 py-2 sm:px-4">
            {photos.length > 1 && (
              <div aria-label="Photo thumbnails" className="flex max-w-full gap-2 overflow-x-auto py-1">
                {photos.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Select photo ${index + 1}`}
                    aria-pressed={index === active}
                    onClick={() => setActive(index)}
                    className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 border-transparent bg-white hover:border-brand-300 aria-pressed:border-brand-700 sm:h-14 sm:w-20"
                  >
                    <Thumbnail src={src} />
                  </button>
                ))}
              </div>
            )}
            <p className="flex items-center gap-1.5 py-1 text-xs font-semibold text-slate-600">
              <Search aria-hidden="true" className="size-3.5 shrink-0 text-brand-700" />
              <span className="vehicle-photo-zoom__hover-hint">Hover over the photo to zoom</span>
              <span className="vehicle-photo-zoom__touch-hint">Tap the photo to zoom</span>
            </p>
          </div>
        </>
      )}
    </section>
  );
}
