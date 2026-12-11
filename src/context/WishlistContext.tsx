import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Get, Post, Delete, getApiErrorMessage } from "../../ApiHelper";
import { toast } from "sonner";
import { getBuyerToken, useBuyerToken } from "@/lib/buyerSession";
import type { Auction } from "@/lib/auctions";
import { WishlistContext } from "./wishlist-context";

const emptyWishlist: Auction[] = [];

export function WishlistProvider({ children }: { children: ReactNode }) {
  const token = useBuyerToken();
  const pending = useRef(new Set<string>());
  const [wishlist, setWishlist] = useState<{ token: string; items: Auction[] }>();
  const [listAttempt, setListAttempt] = useState(0);
  const [listResult, setListResult] = useState<{ token: string; attempt: number; failed: boolean }>();
  const items = token && wishlist?.token === token ? wishlist.items : emptyWishlist;
  const listStatus = !token ? "ready"
    : listResult?.token !== token || listResult.attempt !== listAttempt ? "loading"
    : listResult.failed ? "error" : "ready";
  const retryList = useCallback(() => setListAttempt((attempt) => attempt + 1), []);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    Get("website/wishlist/list")
      .then(({ data }) => {
        if (cancelled) return;
        const auctions = (data as { data?: Auction[] } | null)?.data;
        if (!Array.isArray(auctions)) throw new Error("Invalid wishlist response.");
        setWishlist({ token, items: auctions });
        setListResult({ token, attempt: listAttempt, failed: false });
      })
      .catch(() => {
        if (!cancelled) setListResult({ token, attempt: listAttempt, failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [token, listAttempt]);

  const has = useCallback(
    (id: number) => items.some((a) => a.id === id),
    [items],
  );

  const toggle = useCallback(
    async (auction: Auction) => {
      if (!token) return;
      const { id } = auction;
      const requestKey = token + ":" + id;
      if (pending.current.has(requestKey)) return;
      pending.current.add(requestKey);
      const saved = items.some((a) => a.id === id);

      setWishlist((previous) => {
        const current = previous?.token === token ? previous.items : emptyWishlist;
        return { token, items: saved ? current.filter((a) => a.id !== id) : [auction, ...current] };
      });

      try {
        const response = saved
          ? await Delete("website/wishlist/remove", { auctionId: id })
          : await Post("website/wishlist/add", { auctionId: id });
        const body = response.data as { success?: boolean; message?: string } | null;
        if (!body?.success) throw new Error(body?.message || "Please try again.");
        if (getBuyerToken() === token) {
          toast.success(saved ? "Removed from wishlist" : "Added to wishlist", {
            id: "wishlist-" + id,
            description: auction.name,
          });
        }
      } catch (error: unknown) {
        setWishlist((previous) => previous?.token === token
          ? { token, items: saved ? [auction, ...previous.items.filter((a) => a.id !== id)] : previous.items.filter((a) => a.id !== id) }
          : previous);
        if (getBuyerToken() === token) {
          toast.error(saved ? "Could not remove from wishlist" : "Could not add to wishlist", {
            id: "wishlist-" + id,
            description: getApiErrorMessage(error) ?? "Please try again.",
          });
        }
      } finally {
        pending.current.delete(requestKey);
      }
    },
    [items, token],
  );

  const remove = useCallback(
    (id: number) => {
      const found = items.find((a) => a.id === id);
      if (found) toggle(found);
    },
    [items, toggle],
  );

  return (
    <WishlistContext.Provider value={{ items, has, toggle, remove, listStatus, retryList }}>
      {children}
    </WishlistContext.Provider>
  );
}
