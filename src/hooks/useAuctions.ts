import { useEffect, useState } from "react";
import { Get } from "../../ApiHelper";
import type { Auction } from "@/lib/auctions";

export function useAuctions(
  kind: "live" | "upcoming",
  limit?: number,
  enabled = true,
) {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    // useHeader=false: public endpoint, no token needed
    Get(`website/auction/${kind}`, limit ? { limit } : {}, false)
      .then((res) => {
        if (cancelled) return;
        setAuctions((res.data as { data?: Auction[] }).data ?? []);
        setError(false);
      })
      .catch(() => !cancelled && setError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [kind, limit, enabled]);

  return { auctions, loading, error };
}