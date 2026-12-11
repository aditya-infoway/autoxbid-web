import { CalendarDays, LayoutGrid, Timer } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import LiveAuctions from "@/components/home/LiveAuction";

const statuses = [
  { value: "", title: "All auctions", icon: LayoutGrid },
  { value: "Ending Soon", title: "Ending soon", icon: Timer },
  { value: "Upcoming", title: "Upcoming", icon: CalendarDays },
];

export default function Vehicles() {
  const [filters, setFilters] = useSearchParams();
  const status = filters.get("status") ?? "";

  return (
    <>
      <section className="border-b border-brand-100 bg-brand-50">
        <div className="container-page py-8 sm:py-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-950 sm:text-5xl">
            Vehicle auctions
          </h1>
          <div
            role="group"
            aria-label="Auction status"
            className="mt-5 flex flex-wrap gap-2"
          >
            {statuses.map(({ value, title, icon: Icon }) => (
              <button
                key={title}
                type="button"
                aria-pressed={value === status}
                onClick={() => {
                  const next = new URLSearchParams(filters);
                  if (value) next.set("status", value);
                  else next.delete("status");
                  setFilters(next);
                }}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 text-xs font-semibold text-brand-700 transition hover:border-brand-400 aria-pressed:border-brand-600 aria-pressed:bg-brand-600 aria-pressed:text-white sm:text-sm"
              >
                <Icon aria-hidden="true" className="size-4" /> {title}
              </button>
            ))}
          </div>
        </div>
      </section>
      <LiveAuctions catalog />
    </>
  );
}
