import { Heart } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useWishlist } from "@/context/wishlist-context";
import type { Auction } from "@/lib/auctions";

export default function HeartButton({
  auction,
  className = "",
}: {
  auction: Auction;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const saved = has(auction.id);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved auctions" : "Save auction"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!localStorage.getItem("buyerAuthToken")) {
          navigate("/login", { state: { from: location.pathname } });
          return;
        }
        toggle(auction);
      }}
      className={`rounded-full bg-white/90 p-1.5 text-zinc-600 shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-accent-500 ${className}`}
    >
      <Heart
        className={`h-4 w-4 ${saved ? "fill-red-500 text-red-500" : ""}`}
      />
    </button>
  );
}
