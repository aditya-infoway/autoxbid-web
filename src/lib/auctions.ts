export type Auction = {
  brand: string;
  type: string;
  id: number;
  name: string;
  company: string;
  location: string;
  startingBid: number;
  endsAt: string;
  status: "Live" | "Ending Soon" | "Upcoming";
  opensAt?: string;
  image: string;
  promotionAmount?: number;
};

export type AuctionDetail = {
  id: number;
  auctionNo: string;
  name: string;
  status: "Live" | "Upcoming" | "Ended";
  company: string;
  location: string;
  endsAt: string | null;
  opensAt: string | null;
  gallery: string[];
  vehicle: {
    category?: string;
    brand?: string;
    model?: string;
    year?: string;
    registrationState?: string;
    rtoCode?: string;
    fuelType?: string;
    transmission?: string;
    ownership?: string;
    kmDriven?: string;
    color?: string;
    engineCapacity?: string;
    condition?: string;
    insuranceStatus?: string;
    insuranceExpiry?: string;
    batteryCondition?: string;
    tyreCondition?: string;
    description?: string;
  };
  inspection: {
    available?: string;
    startDate?: string;
    endDate?: string;
    from?: string;
    to?: string;
  };
  pricing: {
    startingBid: number;
    bidIncrement: number;
    securityDeposit: number;
    buyerFee: number;
    gstRate?: string;
    paymentDeadline?: string;
  };
  schedule: {
    auctionType?: string;
    autoExtension?: string;
    extensionMinutes?: string;
    maxExtensions?: string;
  };
  documents: {
    rcBook: boolean;
    insurance: boolean;
    noc: boolean;
    financeAuth: boolean;
    inspectionReports: boolean;
    otherDocuments: boolean;
  };
  terms?: string;
};

const openingDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Kolkata",
});
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatRupees(amount: number) {
  return rupees.format(amount);
}

export function formatOpeningDate(isoDate: string) {
  return `Opens ${openingDate.format(new Date(isoDate))}`;
}

export function selectSponsoredAuction(listings: Auction[]) {
  return listings.reduce<Auction | undefined>((best, auction) => {
    if (
      auction.status === "Upcoming" ||
      (auction.promotionAmount ?? 0) <= (best?.promotionAmount ?? 0)
    ) {
      return best;
    }
    return auction;
  }, undefined);
}

export const auctions: Auction[] = [];
export const upcomingAuctions: Auction[] = [];
