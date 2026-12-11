import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Get, Post, Delete } from "../../ApiHelper";
import { useBuyerToken } from "@/lib/buyerSession";
import type { Auction } from "@/lib/auctions";
import { WishlistContext } from "./wishlist-context";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const token = useBuyerToken();
  const [items, setItems] = useState<Auction[]>([]);

  // Load on login, clear on logout
  useEffect(() => {
    if (!token) {
      setItems([]);
      return;
    }
    let cancelled = false;
    Get("website/wishlist/list", {}, true)
      .then((res) => {
        if (!cancelled) setItems((res.data as { data?: Auction[] }).data ?? []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token]);

  const has = useCallback(
    (id: number) => items.some((a) => a.id === id),
    [items],
  );

  const toggle = useCallback(
    (auction: Auction) => {
      const saved = items.some((a) => a.id === auction.id);
      // optimistic update
      setItems((p) =>
        saved ? p.filter((a) => a.id !== auction.id) : [auction, ...p],
      );
      const call = saved
        ? Delete("website/wishlist/remove", { auctionId: auction.id }, true)
        : Post("website/wishlist/add", { auctionId: auction.id }, true);
      // revert if the server call fails
      call.catch(() =>
        setItems((p) =>
          saved ? [auction, ...p] : p.filter((a) => a.id !== auction.id),
        ),
      );
    },
    [items],
  );

  const remove = useCallback(
    (id: number) => {
      const found = items.find((a) => a.id === id);
      if (found) toggle(found);
    },
    [items, toggle],
  );

  return (
    <WishlistContext.Provider value={{ items, has, toggle, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}


