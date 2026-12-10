import { useEffect, useMemo, useState } from "react";
import { Get } from "../../ApiHelper";
import type { AuctionDetail } from "@/lib/auctions";

export function useAuction(id?: string) {
  const [attempt, setAttempt] = useState(0);
  const request = useMemo(() => ({ id, attempt }), [id, attempt]);
  const [result, setResult] = useState<{
    request: typeof request;
    auction: AuctionDetail | null;
    error: boolean;
  }>();

  useEffect(() => {
    if (!request.id) return;
    let cancelled = false;

    Get(`website/auction/${request.id}`)
      .then(({ data }) => {
        if (cancelled) return;
        const response = data as { data?: AuctionDetail; status?: number; success?: boolean } | null;
        setResult({
          request,
          auction: response?.data ?? null,
          error: response?.success === false && response.status !== 404,
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const status = (error as { response?: { status?: number } } | null)?.response?.status;
        setResult({ request, auction: null, error: status !== 404 });
      });

    return () => { cancelled = true; };
  }, [request]);

  const current = result?.request === request ? result : undefined;
  return {
    auction: current?.auction ?? null,
    loading: Boolean(id) && !current,
    error: current?.error ?? false,
    retry: () => setAttempt((count) => count + 1),
  };
}
