import { Link } from "react-router-dom";
import { Building2, MapPin } from "lucide-react";
import { useWishlist } from "@/context/wishlist-context";
import HeartButton from "@/components/common/HeartButton";
import AuctionCountdown from "@/components/home/AuctionCountdown";
import { formatOpeningDate, formatRupees } from "@/lib/auctions";

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <section className="container-page py-10 sm:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
        Saved Auctions
      </h1>
      <p className="mt-2 text-slate-600">{items.length} saved</p>

      {!items.length ? (
        <p className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm text-slate-700">
          Nothing saved yet. Tap the heart on any auction to save it here.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((a) => (
            <div
              key={a.id}
              className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >
              <Link to={`/vehicles/${a.id}`} className="block">
                <img
                  src={a.image}
                  alt={a.name}
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <h2 className="font-bold text-zinc-900">{a.name}</h2>
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-zinc-500">
                    <Building2 className="size-3.5" />
                    {a.company}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-zinc-500">
                    <MapPin className="size-3.5" />
                    {a.location}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-zinc-900">
                    {formatRupees(a.startingBid)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-700">
                    {a.status === "Upcoming" && a.opensAt ? (
                      formatOpeningDate(a.opensAt)
                    ) : (
                      <>
                        Ends in:{" "}
                        <AuctionCountdown
                          endsAt={a.endsAt}
                          className="font-mono font-bold"
                        />
                      </>
                    )}
                  </p>
                </div>
              </Link>
              <HeartButton auction={a} className="absolute left-3 top-3" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
