import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { ArrowUpRight, CircleCheck, Gavel, IndianRupee, Info, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AuthFieldError } from "@/components/common/AuthFields";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2 });
const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-extrabold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600";
const secondary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand-200 px-4 text-sm font-bold text-brand-800 hover:bg-brand-50";

function parseAmount(value: string) {
  if (!/^[0-9]+(?:\.[0-9]{1,2})?$/.test(value)) return undefined;
  const [whole, fraction = ""] = value.split(".");
  const paise = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(paise) && paise > 0 ? paise : undefined;
}

function BidDialog({ name, minimum, increment, openForBid, onClose }: {
  name: string;
  minimum: number;
  increment: number;
  openForBid: boolean;
  onClose: () => void;
}) {
  const [amount, setAmount] = useState("");
  const [reviewedAmount, setReviewedAmount] = useState<number>();
  const [error, setError] = useState<string>();
  const amountInput = useRef<HTMLInputElement>(null);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!openForBid) return;
    const paise = parseAmount(amount.trim());
    const message = paise === undefined
      ? "Enter a valid bid amount in rupees."
      : paise < Math.round(minimum * 100)
        ? "Enter " + rupees.format(minimum) + " or more."
        : undefined;
    if (message || paise === undefined) {
      setError(message);
      amountInput.current?.focus();
      return;
    }
    setReviewedAmount(paise / 100);
  }

  return (
    <Dialog open onClose={onClose} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-brand-950/65" />
      <div className="fixed inset-0 overflow-y-auto overscroll-contain">
        <div className="flex min-h-dvh items-end justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:items-center sm:p-6">
          <DialogPanel className="w-full min-w-0 max-w-lg overflow-hidden rounded-2xl bg-white text-brand-950 shadow-xl sm:rounded-3xl">
            <header className="flex items-start gap-3 border-b border-brand-100 bg-brand-50 p-4 sm:px-6 sm:py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-800"><Gavel aria-hidden="true" className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-xl font-extrabold">Place Bid</DialogTitle>
                <p className="mt-1 text-sm wrap-anywhere text-slate-600">{name}</p>
              </div>
              <button type="button" aria-label="Close bid dialog" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-xl text-brand-800 hover:bg-brand-100"><X aria-hidden="true" className="size-5" /></button>
            </header>

            <div className="p-4 sm:p-6">
              <dl className="grid gap-2 min-[24rem]:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-brand-100 px-3 py-2.5">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><IndianRupee aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> Minimum opening bid</dt>
                  <dd className="mt-1 text-base font-extrabold break-words tabular-nums">{rupees.format(minimum)}</dd>
                </div>
                <div className="min-w-0 rounded-xl border border-brand-100 px-3 py-2.5">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-slate-600"><ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-brand-700" /> Minimum bid increment</dt>
                  <dd className="mt-1 text-base font-extrabold break-words tabular-nums">{increment > 0 ? rupees.format(increment) : "Not specified"}</dd>
                </div>
              </dl>
              <p id="bid-preview-note" className="mt-3 flex items-start gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-xs leading-relaxed text-brand-900"><Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" /> Preview only. This amount will not be sent to the auction.</p>

              {!openForBid ? (
                <div className="mt-4">
                  <p role="status" className="text-sm font-semibold text-red-700">This auction has closed.</p>
                  <button type="button" onClick={onClose} className={secondary + " mt-3"}>Close</button>
                </div>
              ) : reviewedAmount !== undefined ? (
                <div className="mt-4">
                  <p role="status" className="flex items-center gap-2 text-sm font-bold"><CircleCheck aria-hidden="true" className="size-5 text-emerald-700" /> Bid preview <strong className="break-words tabular-nums">{rupees.format(reviewedAmount)}</strong></p>
                  <div className="mt-4 grid gap-2 min-[24rem]:grid-cols-2">
                    <button type="button" onClick={() => setReviewedAmount(undefined)} className={secondary}>Edit amount</button>
                    <button type="button" onClick={onClose} className={primary}>Done</button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={review} className="mt-4">
                  <label htmlFor="auction-bid-amount" className="block text-sm font-bold">Bid amount</label>
                  <div className="relative mt-1.5">
                    <IndianRupee aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-brand-700" />
                    <input
                      id="auction-bid-amount"
                      ref={amountInput}
                      required
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      maxLength={20}
                      placeholder="Enter your bid amount"
                      value={amount}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? "bid-preview-note auction-bid-amount-error" : "bid-preview-note"}
                      onChange={(event) => { setAmount(event.target.value); setError(undefined); }}
                      className="auth-input pl-9 tabular-nums"
                    />
                  </div>
                  <div className="mt-1"><AuthFieldError name="auction-bid-amount" message={error} /></div>
                  <button type="button" className="min-h-10 text-sm font-bold text-brand-700 hover:underline" onClick={() => { setAmount(String(minimum)); setError(undefined); amountInput.current?.focus(); }}>Use minimum amount</button>
                  <div className="mt-2 grid gap-2 min-[24rem]:grid-cols-2">
                    <button type="button" onClick={onClose} className={secondary}>Cancel</button>
                    <button type="submit" className={primary}><Gavel aria-hidden="true" className="size-4" /> Review bid</button>
                  </div>
                </form>
              )}
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

export default function AuctionBid({ name, status, opensAt, endsAt, minimum, increment }: {
  name: string;
  status: string;
  opensAt: string | null;
  endsAt: string | null;
  minimum: number;
  increment: number;
}) {
  const [showDialog, setShowDialog] = useState(false);
  const [clock, setClock] = useState(Date.now);
  const opening = opensAt ? Date.parse(opensAt) : NaN;
  const deadline = endsAt ? Date.parse(endsAt) : NaN;
  const live = status === "Live" || status === "Ending Soon";
  const waiting = Number.isFinite(opening) && clock < opening;
  const closed = status === "Ended" || (Number.isFinite(deadline) && clock >= deadline);
  const validMinimum = Number.isFinite(minimum) && minimum > 0;
  const openForBid = live && !waiting && !closed && validMinimum;

  useEffect(() => {
    if (!live || closed) return;
    const nextChange = waiting ? opening : deadline;
    if (!Number.isFinite(nextChange)) return;
    const timer = window.setTimeout(() => setClock(Date.now()), Math.min(2_147_483_647, Math.max(1, nextChange - Date.now())));
    return () => window.clearTimeout(timer);
  }, [clock, closed, deadline, live, opening, waiting]);

  return (
    <div className="border-t border-brand-100 bg-brand-50/40 px-4 py-4 sm:px-5">
      <button type="button" aria-haspopup="dialog" className={primary + " w-full"} disabled={!openForBid} onClick={() => setShowDialog(true)}>
        <Gavel aria-hidden="true" className="size-4" /> Place Bid
      </button>
      <p className="mt-2 text-center text-xs leading-relaxed text-slate-600">
        {closed ? "This auction has closed." : !live || waiting ? "Bidding opens when the auction goes live." : !validMinimum ? "The opening amount is unavailable." : "Review the amount and minimum increment."}
      </p>
      {showDialog && <BidDialog name={name} minimum={minimum} increment={increment} openForBid={openForBid} onClose={() => setShowDialog(false)} />}
    </div>
  );
}
