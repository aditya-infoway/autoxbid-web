import { useEffect, useState } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { ArrowRight, CalendarDays, CarFront, CircleHelp, Gavel, House, Landmark, LogIn, Mail, Menu, Phone, UserPlus, X } from "lucide-react";
import { Link } from "react-router-dom";
import { supportEmail, supportPhone } from "@/lib/siteContact";
import logo from "../../assets/logo.png";

const links = [
  { to: "/#home", label: "Home", icon: House },
  { to: "/#live-auctions", label: "Live Auctions", icon: Gavel },
  { to: "/vehicles?status=Upcoming", label: "Upcoming Auctions", icon: CalendarDays },
  { to: "/vehicles", label: "All Vehicles", icon: CarFront },
  { to: "/finance-partners", label: "Finance Partners", icon: Landmark },
  { to: "/how-it-works", label: "How It Works", icon: CircleHelp },
  { to: "/contact-us", label: "Contact Us", icon: Mail },
];

const accountLinks = [
  { to: "/login", label: "Login", icon: LogIn, style: "border border-brand-200 bg-white text-brand-700 hover:bg-brand-50" },
  { to: "/register", label: "Register", icon: UserPlus, style: "bg-brand-600 text-white hover:bg-brand-700" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-brand-950 text-blue-100">
        <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 py-2 text-[11px] font-medium lg:grid-cols-[1fr_auto_1fr] lg:gap-4 lg:text-xs">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex items-center gap-1 whitespace-nowrap sm:gap-1.5"><Phone aria-hidden="true" className="size-3.5 text-brand-300" />{supportPhone}</span>
            <span className="hidden items-center gap-1.5 whitespace-nowrap sm:inline-flex"><Mail aria-hidden="true" className="size-3.5 text-brand-300" />{supportEmail}</span>
          </div>
          <p className="hidden text-center font-semibold text-white lg:block">Find your next car. Bid at your pace.</p>
          <nav aria-label="Support links" className="flex items-center justify-end gap-2 whitespace-nowrap sm:gap-3">
            <Link to="/how-it-works" className="hidden hover:text-white hover:underline min-[360px]:inline">Help</Link>
            <Link to="/how-it-works#auction-faq" className="hover:text-white hover:underline">FAQ</Link>
            <Link to="/contact-us" className="hover:text-white hover:underline">Contact Us</Link>
          </nav>
        </div>
      </div>
      <div className="container-page flex h-16 items-center justify-between gap-2 lg:h-[4.5rem] lg:gap-3">
        <Link to="/#home" className="brand-logo shrink-0" aria-label="AutoBid home"><img src={logo} alt="AutoBid" /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-3 lg:flex xl:gap-4">
          {links.map(({ to, label }) => (
            <Link to={to} key={label} className="rounded-sm text-xs font-semibold text-slate-700 transition hover:text-brand-600 xl:text-sm">{label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-0">
          {accountLinks.map(({ to, label, icon: Icon, style }) => (
            <Link key={to} to={to} className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition sm:px-3 sm:text-xs ${style}`}>
              <Icon aria-hidden="true" className="hidden size-4 xl:block" />{label}
            </Link>
          ))}
        </div>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open} className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition hover:bg-brand-100 lg:hidden">
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </div>
      <Dialog open={open} onClose={setOpen} className="relative z-50">
        <DialogBackdrop transition className="fixed inset-0 bg-brand-950/70 backdrop-blur-sm motion-safe:transition-opacity motion-safe:duration-200 data-closed:opacity-0" />
        <div className="fixed inset-0 flex justify-end">
          <DialogPanel transition className="flex h-full w-full max-w-[23rem] flex-col overflow-y-auto border-l border-blue-900 bg-brand-950 p-5 text-white shadow-2xl motion-safe:transition-transform motion-safe:duration-200 data-closed:translate-x-full">
            <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-5">
              <Link to="/#home" onClick={() => setOpen(false)} className="brand-logo rounded-lg bg-white" aria-label="AutoBid home"><img src={logo} alt="AutoBid" /></Link>
              <button type="button" data-autofocus onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-lg bg-white/10 transition hover:bg-white/20">
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <DialogTitle className="mb-3 mt-6 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Explore AutoBid</DialogTitle>
            <nav aria-label="Mobile navigation" className="grid gap-2">
              {links.map(({ to, label, icon: Icon }) => (
                <Link key={label} to={to} onClick={() => setOpen(false)} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 text-sm font-semibold transition hover:border-blue-400/50 hover:bg-white/10">
                  <span className="grid size-9 place-items-center rounded-lg bg-blue-500/20 text-blue-100"><Icon aria-hidden="true" className="size-4" /></span>
                  {label}
                  <ArrowRight aria-hidden="true" className="ml-auto size-4 text-blue-200 transition group-hover:translate-x-0.5" />
                </Link>
              ))}
            </nav>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {accountLinks.map(({ to, label, icon: Icon, style }) => (
                <Link key={to} to={to} onClick={() => setOpen(false)} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold transition ${style}`}>
                  <Icon aria-hidden="true" className="size-4" />{label}
                </Link>
              ))}
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </header>
  );
}
