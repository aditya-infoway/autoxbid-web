import { useBuyerToken } from "@/lib/buyerSession";
import { CarFront, CircleUserRound, Gavel, House } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const tabs = [
  { id: "home", to: "/#home", label: "Home", icon: House },
  { id: "auctions", to: "/vehicles?status=Live", label: "Auctions", icon: Gavel },
  { id: "vehicles", to: "/vehicles", label: "Vehicles", icon: CarFront },
  { id: "account", to: "/login", label: "Account", icon: CircleUserRound },
];

export default function AppBottomNav() {
  const { hash, pathname, search } = useLocation();
  const token = useBuyerToken();
  const auctionView = pathname === "/vehicles" && new URLSearchParams(search).get("status") === "Live";

  let activeTab: string | undefined;
  if (auctionView || (pathname === "/" && hash === "#live-auctions")) activeTab = "auctions";
  else if (pathname === "/") activeTab = "home";
  else if (pathname === "/vehicles" || pathname.startsWith("/vehicles/")) activeTab = "vehicles";
  else if (pathname === "/login" || pathname === "/register" || pathname === "/profile" || pathname === "/dashboard") activeTab = "account";

  return (
    <nav aria-label="App navigation" className="app-bottom-nav fixed z-40 rounded-full border border-slate-200 bg-white shadow-[0_6px_24px_#07152f26]">
      <div className="grid h-[var(--app-nav-height)] grid-cols-4 gap-1 px-3 py-1.5">
        {tabs.map(({ id, to, label, icon: Icon }) => (
          <Link key={id} to={id === "account" && token ? "/profile" : to} aria-current={id === activeTab ? "page" : undefined} className="group flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-full text-[11px] font-semibold text-slate-600 hover:bg-slate-50 aria-[current=page]:text-brand-700">
            <span className="grid h-8 w-12 place-items-center rounded-full group-aria-[current=page]:bg-brand-100">
              <Icon aria-hidden="true" className="size-5" />
            </span>
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
