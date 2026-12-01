import { ArrowRight, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const groups = [
  { title: "Explore", links: [
    { label: "Live auctions", to: "/#live-auctions" },
    { label: "Upcoming auctions", to: "/vehicles?status=Upcoming" },
    { label: "All vehicles", to: "/vehicles" },
  ] },
  { title: "Buyer resources", links: [
    { label: "How It Works", to: "/how-it-works" },
    { label: "Finance Partners", to: "/finance-partners" },
    { label: "Financing guidance", to: "/#financing" },
    { label: "Auction FAQs", to: "/how-it-works#auction-faq" },
    { label: "Contact Us", to: "/contact-us" },
  ] },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-accent-500 bg-brand-950 text-white">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 py-10 sm:grid-cols-[minmax(0,1.3fr)_1fr_1fr] sm:gap-8 sm:py-12">
          <div className="col-span-2 sm:col-span-1">
            <Link to="/#home" className="brand-logo rounded-lg bg-white" aria-label="AutoBid home"><img src={logo} alt="AutoBid" /></Link>
            <p className="mt-4 max-w-64 text-sm leading-relaxed text-blue-100">Browse vehicle auctions, compare bids, and find your next car.</p>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-sm font-bold">{title}</h2>
              <ul className="mt-3 space-y-1 text-sm text-blue-100">
                {links.map(({ label, to }) => (
                  <li key={to}><Link to={to} className="group inline-flex items-center gap-1 rounded-sm py-1 transition hover:text-white hover:underline hover:underline-offset-4">
                    {label}<ArrowRight aria-hidden="true" className="size-3 shrink-0 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-blue-900 py-4 text-xs text-blue-100 sm:text-sm">
          <p>© {new Date().getFullYear()} AutoBid. All rights reserved.</p>
          <Link to="/#home" className="inline-flex items-center gap-1.5 rounded-lg border border-blue-800 px-3 py-2 transition hover:border-blue-500 hover:bg-blue-900 hover:text-white">
            Back to top <ArrowUp aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
