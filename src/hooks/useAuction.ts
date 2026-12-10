import { useEffect, useState } from "react";
import { Get } from "../../ApiHelper";
import type { AuctionDetail } from "@/lib/auctions";

export function useAuction(id?: string) {
  const [auction, setAuction] = useState<AuctionDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
     Get(`website/auction/${id}`, {}, true)
      .then((res) => {
        if (!cancelled)
          setAuction((res.data as { data?: AuctionDetail }).data ?? null);
      })
      .catch(() => !cancelled && setAuction(null))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { auction, loading };
}