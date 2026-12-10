import { ChevronRight, House } from "lucide-react";
import { Link, matchPath, useLocation } from "react-router-dom";
import { auctions } from "@/lib/auctions";

const pageTitles = new Map([
  ["/how-it-works", "How It Works"],
  ["/finance-partners", "Finance Partners"],
  ["/contact-us", "Contact Us"],
  ["/vehicles", "All Vehicles"],
  ["/login", "Login"],
  ["/register", "Register"],
  ["/dashboard", "Dashboard"],
  ["/profile", "My Profile"],
]);

export default function Breadcrumb() {
  const { pathname } = useLocation();
  const vehicle = matchPath("/vehicles/:id", pathname);
  const id = vehicle?.params.id;
  const title = vehicle
    ? auctions.find((auction) => String(auction.id) === id)?.name ?? "Auction not found"
    : pageTitles.get(pathname.replace(/\/$/, "").toLowerCase());

  if (!title) return null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-brand-100 bg-white">
      <ol className="container-page flex min-h-11 flex-wrap items-center gap-x-2 gap-y-1 py-2 text-xs sm:text-sm">
        <li className="shrink-0">
          <Link to="/" className="inline-flex items-center gap-1.5 rounded-sm font-medium text-slate-600 hover:text-brand-700 hover:underline">
            <House aria-hidden="true" className="size-3.5 shrink-0" /> Home
          </Link>
        </li>
        {vehicle && (
          <li className="flex shrink-0 items-center gap-2">
            <ChevronRight aria-hidden="true" className="size-3.5 text-slate-400" />
            <Link to="/vehicles" className="rounded-sm font-medium text-slate-600 hover:text-brand-700 hover:underline">All Vehicles</Link>
          </li>
        )}
        <li aria-current="page" className="flex min-w-0 items-center gap-2 font-semibold text-brand-950">
          <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-slate-400" />
          <span className="min-w-0 wrap-anywhere">{title}</span>
        </li>
      </ol>
    </nav>
  );
}
