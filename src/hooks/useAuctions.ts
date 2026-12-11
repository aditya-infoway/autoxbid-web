import { useEffect, useMemo, useState } from "react";
import { Get } from "../../ApiHelper";
import type { Auction } from "@/lib/auctions";

const emptyAuctions: Auction[] = [];

export function useAuctions(
  kind: "live" | "upcoming" | "sponsored",
  limit?: number,
  enabled = true,
) {
  const request = useMemo(
    () => ({ kind, limit, enabled }),
    [kind, limit, enabled],
  );
  const [result, setResult] = useState<{
    request: typeof request;
    auctions: Auction[];
    error: boolean;
  }>();

  useEffect(() => {
    if (!request.enabled) return;
    let cancelled = false;

    Get(
      `website/auction/${request.kind}`,
      request.limit ? { limit: request.limit } : {},
      false,
    )
      .then(({ data }) => {
        if (!cancelled)
          setResult({
            request,
            auctions:
              (data as { data?: Auction[] } | null)?.data ?? emptyAuctions,
            error: false,
          });
      })
      .catch(() => {
        if (!cancelled)
          setResult({ request, auctions: emptyAuctions, error: true });
      });

    return () => {
      cancelled = true;
    };
  }, [request]);

  const current = result?.request === request ? result : undefined;
  return {
    auctions: current?.auctions ?? emptyAuctions,
    loading: enabled && !current,
    error: current?.error ?? false,
  };
}
