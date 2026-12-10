// import { useEffect, useState } from "react";
// import type { Auction } from "@/lib/auctions";

// function remainingSeconds(deadline: number) {
//   return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
// }

// function getDeadline(auction: Auction) {
//   const key = `autobid.demo.deadline.${auction.id}`;
//   const [hours, minutes, seconds] = auction.endsIn.split(":").map(Number);
//   const deadline = Date.now() + ((hours * 60 + minutes) * 60 + seconds) * 1000;
//   try {
//     const stored = Number(sessionStorage.getItem(key));
//     if (Number.isFinite(stored) && stored > 0) return stored;
//     sessionStorage.setItem(key, String(deadline));
//   } catch {
//     // The countdown still works when browser storage is unavailable.
//   }
//   return deadline;
// }

// export default function AuctionCountdown({ auction, className }: { auction: Auction; className?: string }) {
//   const [deadline] = useState(() => getDeadline(auction));
//   const [seconds, setSeconds] = useState(() => remainingSeconds(deadline));

//   const ended = seconds === 0;

//   useEffect(() => {
//     if (ended) return;
//     const timer = window.setInterval(() => setSeconds(remainingSeconds(deadline)), 1000);
//     return () => window.clearInterval(timer);
//   }, [deadline, ended]);

//   const time = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
//     .map((unit) => String(unit).padStart(2, "0"))
//     .join(":");

//   return <span role="timer" className={className}>{seconds === 0 ? "Auction ended" : time}</span>;
// }


import { useEffect, useState } from "react";

function remainingSeconds(deadline: number) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

export default function AuctionCountdown({ endsAt, className }: { endsAt?: string; className?: string }) {
  const deadline = endsAt ? new Date(endsAt).getTime() : NaN;
  const [seconds, setSeconds] = useState(() => remainingSeconds(deadline));
  const invalid = Number.isNaN(deadline);
  const ended = !invalid && seconds === 0;

  useEffect(() => {
 if (ended || invalid) return;
    const timer = window.setInterval(() => setSeconds(remainingSeconds(deadline)), 1000);
    return () => window.clearInterval(timer);
}, [deadline, ended, invalid]);
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
if (invalid) return <span className={className}>—</span>;
  return <span role="timer" className={className}>{ended ? "Auction ended" : `${days > 0 ? `${days}d ` : ""}${time}`}</span>;
}