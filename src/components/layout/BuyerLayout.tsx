import { useState } from "react";
import {
  CarFront, ChevronDown, ChevronRight, CircleHelp, Gavel, LayoutDashboard, PanelLeft, Settings, UserRound,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { accountSections, buyerSectionPath } from "@/lib/buyerSections";

const links = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "My Profile", to: "/profile", icon: UserRound },
  { label: "Browse Vehicles", to: "/vehicles", icon: CarFront },
  { label: "Auctions", to: "/vehicles?status=Live", icon: Gavel },
  ...accountSections.filter(({ id }) => id !== "settings").map(({ id, label, icon }) => ({ label, to: buyerSectionPath(id), icon })),
  { label: "Support & Help", to: "/contact-us", icon: CircleHelp },
  { label: "Settings & Logout", to: buyerSectionPath("settings"), icon: Settings },
];

export default function BuyerLayout() {
  const [expanded, setExpanded] = useState(false);
  const { pathname, search } = useLocation();
  const activePath = pathname + search;

  return (
    <div className="bg-brand-50/60 py-5 sm:py-9">
      <div className="container-page grid items-start gap-4 sm:gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="min-w-0 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
          <p className="hidden border-b border-slate-100 px-4 py-4 text-base font-extrabold text-brand-950 lg:block">Profile menu</p>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="buyer-menu"
            onClick={() => setExpanded((open) => !open)}
            className="flex min-h-12 w-full items-center gap-3 px-4 text-left text-sm font-bold text-brand-950 hover:bg-brand-50 lg:hidden"
          >
            <PanelLeft aria-hidden="true" className="size-4 shrink-0 text-brand-700" />
            Profile menu
            <ChevronDown aria-hidden="true" className={`ml-auto size-4 shrink-0 text-brand-700 ${expanded ? "rotate-180" : ""}`} />
          </button>
          <nav id="buyer-menu" aria-label="Profile menu" className={(expanded ? "block border-t border-slate-100" : "hidden") + " lg:block lg:border-t-0"}>
            <ul className="divide-y divide-slate-100">
              {links.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    aria-current={activePath === to.split("#")[0] ? "page" : undefined}
                    onClick={() => setExpanded(false)}
                    className="flex min-h-11 items-center gap-3 px-4 py-2 text-sm font-semibold text-brand-950 hover:bg-brand-50 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-800"
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-brand-700" />
                    <span className="min-w-0 flex-1">{label}</span>
                    <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="min-w-0"><Outlet /></div>
      </div>
    </div>
  );
}
