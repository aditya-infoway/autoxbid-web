import type { ReactNode, Ref } from "react";
import auctionPhoto from "../../assets/autobid-auction.jpg";
import auctionPortrait from "../../assets/autobid-auction-portrait.jpg";

export default function AuthLayout({ children, panelRef }: {
  children: ReactNode;
  panelRef?: Ref<HTMLDivElement>;
}) {
  return (
    <section className="bg-brand-50/70 py-5 sm:py-9 lg:py-12">
      <div className="container-page grid max-w-6xl gap-4 sm:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="min-w-0">
          <picture className="relative block h-[clamp(10rem,43vw,15rem)] overflow-hidden rounded-2xl bg-brand-950 lg:sticky lg:top-32 lg:h-full lg:max-h-[max(37rem,calc(100dvh-9rem))] lg:rounded-3xl">
            <source media="(min-width: 64rem)" srcSet={auctionPortrait} />
            <img
              src={auctionPhoto}
              alt="Cars on display while bidders raise their paddles at a vehicle auction"
              width={1402}
              height={1122}
              className="absolute inset-0 size-full object-cover object-center"
            />
          </picture>
        </div>
        <div ref={panelRef} className="min-w-0 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm sm:p-8 lg:min-h-[29rem] lg:rounded-3xl lg:p-9">
          {children}
        </div>
      </div>
    </section>
  );
}
