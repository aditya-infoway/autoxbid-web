import { createContext, useContext } from "react";
import type { Auction } from "@/lib/auctions";

export type WishlistCtx = {
  items: Auction[];
  listStatus: "loading" | "ready" | "error";
  retryList: () => void;
  has: (id: number) => boolean;
  toggle: (auction: Auction) => void;
  remove: (id: number) => void;
};

export const WishlistContext = createContext<WishlistCtx | null>(null);

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
