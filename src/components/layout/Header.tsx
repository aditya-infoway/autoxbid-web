import { useEffect, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  CalendarDays,
  CarFront,
  ChevronRight,
  CircleHelp,
  Gavel,
  House,
  Landmark,
  LogIn,
  Mail,
  Menu,
  Phone,
  UserPlus,
  X,
  Heart,
  UserCircle,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useBuyerToken } from "@/lib/buyerSession";
import { supportEmail, supportPhone } from "@/lib/siteContact";
import logo from "../../assets/logo.png";
import { useWishlist } from "@/context/wishlist-context";

const links = [
  { to: "/#home", label: "Home", icon: House },
  { to: "/#live-auctions", label: "Live Auctions", icon: Gavel },
  {
    to: "/vehicles?status=Upcoming",
    label: "Upcoming Auctions",
    icon: CalendarDays,
  },
  { to: "/vehicles", label: "All Vehicles", icon: CarFront },
  { to: "/finance-partners", label: "Finance Partners", icon: Landmark },
  { to: "/how-it-works", label: "How It Works", icon: CircleHelp },
  { to: "/contact-us", label: "Contact Us", icon: Mail },
];

const accountLinks = [
  {
    to: "/login",
    label: "Login",
    icon: LogIn,
    style: "border border-brand-200 bg-white text-brand-700 hover:bg-brand-50",
  },
  {
    to: "/register",
    label: "Register",
    icon: UserPlus,
    style: "bg-brand-600 text-white hover:bg-brand-700",
  },
];

export default function Header({ appMode }: { appMode: boolean }) {
  const [open, setOpen] = useState(false);
  const { pathname, search, hash } = useLocation();
  const currentPath = `${pathname}${search}${hash}`;

  const isLoggedIn = Boolean(useBuyerToken());
  const { items } = useWishlist();

  useEffect(() => {
    if (appMode) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [appMode]);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-slate-200 ${appMode ? "app-header bg-white" : "bg-white/95 backdrop-blur"}`}
    >
      {!appMode && (
        <div className="bg-brand-950 text-blue-100">
          <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2 text-[11px] font-medium lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:text-xs">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex items-center gap-1 whitespace-nowrap sm:gap-1.5">
                <Phone aria-hidden="true" className="size-3.5 text-brand-300" />
                {supportPhone}
              </span>
              <span className="hidden items-center gap-1.5 whitespace-nowrap sm:inline-flex">
                <Mail aria-hidden="true" className="size-3.5 text-brand-300" />
                {supportEmail}
              </span>
            </div>
            <p className="hidden text-center font-semibold text-white lg:block">
              Find your next car. Bid at your pace.
            </p>
            <nav
              aria-label="Support links"
              className="flex items-center justify-end gap-2 whitespace-nowrap sm:gap-3"
            >
              <Link
                to="/how-it-works"
                className="hidden hover:text-white hover:underline min-[360px]:inline"
              >
                Help
              </Link>
              <Link
                to="/how-it-works#auction-faq"
                className="hover:text-white hover:underline"
              >
                FAQ
              </Link>
              <Link
                to="/contact-us"
                className="hover:text-white hover:underline"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      )}
      <div
        className={`container-page flex items-center justify-between gap-2 ${appMode ? "h-14" : "h-16 lg:h-[4.5rem] lg:gap-3"}`}
      >
        <Link
          to="/#home"
          className="brand-logo shrink-0"
          aria-label="AutoBid home"
        >
          <img src={logo} alt="AutoBid" />
        </Link>
        {!appMode && (
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-3 lg:flex xl:gap-4"
          >
            {links.map(({ to, label }) => (
              <Link
                to={to}
                key={label}
                className="rounded-sm text-xs font-semibold text-slate-700 transition hover:text-brand-600 xl:text-sm"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        {!appMode && (
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-0">
            {isLoggedIn ? (
              <>
                <Link
                  to="/wishlist"
                  className="relative grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 transition hover:bg-brand-100"
                  aria-label={`Saved auctions (${items.length})`}
                >
                  <Heart className="size-5" />
                  {items.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-4 text-white">
                      {items.length}
                    </span>
                  )}
                </Link>
                <Link
                  to="/profile"
                  className="grid size-10 place-items-center rounded-full bg-brand-50 text-brand-700 transition hover:bg-brand-100"
                  aria-label="Profile"
                >
                  <UserCircle className="size-6" />
                </Link>
              </>
            ) : (
              // Login / Register
              accountLinks.map(({ to, label, icon: Icon, style }) => (
                <Link
                  key={to}
                  to={to}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition sm:px-3 sm:text-xs ${style}`}
                >
                  <Icon aria-hidden="true" className="hidden size-4 xl:block" />
                  {label}
                </Link>
              ))
            )}
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={open}
          className={`grid size-11 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-brand-950 transition hover:bg-brand-50 ${appMode ? "" : "lg:hidden"}`}
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </div>
      <Dialog open={open} onClose={setOpen} className="fixed inset-0 z-50">
        <DialogBackdrop
          transition
          className="absolute inset-0 bg-brand-950/45 motion-safe:transition-opacity motion-safe:duration-200 data-closed:opacity-0"
        />
        <div className="absolute inset-0 flex justify-end">
          <DialogPanel
            transition
            className="mobile-drawer flex h-full w-[calc(100%-1.5rem)] max-w-sm flex-col border-l border-slate-200 bg-white text-brand-950 shadow-2xl motion-safe:transition-transform motion-safe:duration-200 data-closed:translate-x-full"
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-5">
              <Link
                to="/#home"
                onClick={() => setOpen(false)}
                className="brand-logo"
                aria-label="AutoBid home"
              >
                <img src={logo} alt="AutoBid" />
              </Link>
              <button
                type="button"
                data-autofocus
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
              <DialogTitle className="mb-3 text-base font-extrabold">
                Explore AutoBid
              </DialogTitle>
              <nav aria-label="Mobile navigation" className="grid gap-1">
                {links.map(({ to, label, icon: Icon }) => {
                  const current =
                    to === currentPath ||
                    (to === "/#home" && pathname === "/" && !hash);
                  return (
                    <Link
                      key={label}
                      to={to}
                      onClick={() => setOpen(false)}
                      aria-current={current ? "page" : undefined}
                      className="group flex min-h-12 items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 group-aria-[current=page]:bg-brand-100">
                        <Icon aria-hidden="true" className="size-[18px]" />
                      </span>
                      {label}
                      <ChevronRight
                        aria-hidden="true"
                        className="ml-auto size-4 shrink-0 text-slate-400 group-aria-[current=page]:text-brand-600"
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div
              className={`grid shrink-0 gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-5 ${isLoggedIn ? "grid-cols-1" : "grid-cols-2"}`}
            >
              {isLoggedIn ? (
                <>
                  <Link
                    to="/wishlist"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brand-200 bg-white px-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
                  >
                    <Heart className="size-4" />
                    Saved Auctions{items.length > 0 ? ` (${items.length})` : ""}
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brand-200 bg-white px-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
                  >
                    <UserCircle className="size-4" />
                    My Profile
                  </Link>
                </>
              ) : (
                accountLinks.map(({ to, label, icon: Icon, style }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setOpen(false)}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold transition ${style}`}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                  </Link>
                ))
              )}
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </header>
  );
}
