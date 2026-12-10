import { Bell, FileText, Gavel, Settings, ShoppingBag, Trophy, Wallet } from "lucide-react";

export const accountSections = [
  { id: "bids", label: "My Bids", icon: Gavel, message: "Bid history is currently unavailable.", to: "/vehicles?status=Live", action: "Browse live auctions" },
  { id: "won", label: "Won Auctions", icon: Trophy, message: "Won auction history is currently unavailable.", to: "/vehicles", action: "Browse auctions" },
  { id: "wallet", label: "My Wallet", icon: Wallet, message: "Wallet balance and transactions are currently unavailable.", to: "/contact-us", action: "Contact support" },
  { id: "orders", label: "My Orders", icon: ShoppingBag, message: "Order history is currently unavailable.", to: "/contact-us", action: "Contact support" },
  { id: "documents", label: "My Documents", icon: FileText, message: "Contact support to review or update the documents on your buyer account.", to: "/contact-us", action: "Contact support" },
  { id: "notifications", label: "Notifications", icon: Bell, message: "Buyer notifications are currently unavailable.", to: "/vehicles?status=Upcoming", action: "See upcoming auctions" },
  { id: "settings", label: "Settings & Logout", icon: Settings, message: "Manage your sign-in session on this device.", to: "/login", action: "Sign in" },
];

export function buyerSectionPath(id: string) {
  return "/profile?section=" + id + "#account-section";
}
