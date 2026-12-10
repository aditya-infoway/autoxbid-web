import { LoaderCircle } from "lucide-react";

export function LoadingSpinner() {
  return <LoaderCircle aria-hidden="true" className="size-4 shrink-0 motion-safe:animate-spin" />;
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-50 px-3 text-sm font-semibold text-brand-800">
      <LoadingSpinner /> {label}
    </div>
  );
}

export function PageLoading() {
  return (
    <div className="grid min-h-64 place-items-center px-4 py-10">
      <LoadingState label="Loading page…" />
    </div>
  );
}
