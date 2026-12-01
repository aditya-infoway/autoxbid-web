export type Auction = {
  brand: string;
  type: "Coupe" | "Sedan";
  id: number;
  name: string;
  company: string;
  location: string;
  startingBid: number;
  currentBid: number;
  endsIn: string;
  status: "Live" | "Ending Soon" | "Upcoming";
  opensAt?: string;
  image: string;
  promotionAmount?: number;
};

const activeAuctions: Auction[] = [
  {
    id: 1,
    brand: "Porsche",
    type: "Coupe",
    name: "2021 Porsche 911 Carrera",
    company: "Premium Motors",
    location: "Miami, FL",
    startingBid: 8500000,
    currentBid: 9250000,
    endsIn: "01:45:20",
    status: "Live",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    brand: "BMW",
    type: "Coupe",
    name: "2020 BMW M4 Coupe",
    company: "Luxury Auto Group",
    location: "Los Angeles, CA",
    startingBid: 5500000,
    currentBid: 6120000,
    endsIn: "00:32:15",
    status: "Live",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    brand: "Audi",
    type: "Sedan",
    name: "2022 Audi RS e-tron GT",
    company: "Future Drive",
    location: "Seattle, WA",
    startingBid: 11000000,
    currentBid: 11850000,
    endsIn: "00:15:45",
    status: "Ending Soon",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    brand: "Ford",
    type: "Coupe",
    name: "1969 Ford Mustang Boss",
    company: "Classic Rides",
    location: "Austin, TX",
    startingBid: 7500000,
    currentBid: 8200000,
    endsIn: "03:20:10",
    status: "Live",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?q=80&w=1000&auto=format&fit=crop",
  },
  // PLACEHOLDER (replace with real data)
  {
    id: 6,
    brand: "Porsche",
    type: "Coupe",
    name: "2021 Porsche 911 Carrera (placeholder)",
    company: "Premium Motors",
    location: "Miami, FL",
    startingBid: 8500000,
    currentBid: 9250000,
    endsIn: "01:45:20",
    status: "Live",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop",
  },
  // PLACEHOLDER (replace with real data)
  {
    id: 7,
    brand: "BMW",
    type: "Coupe",
    name: "2020 BMW M4 Coupe (placeholder)",
    company: "Luxury Auto Group",
    location: "Los Angeles, CA",
    startingBid: 5500000,
    currentBid: 6120000,
    endsIn: "00:32:15",
    status: "Live",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop",
  },
  // BIG CARD (4th column)
  {
    id: 3,
    brand: "Mercedes-AMG",
    type: "Coupe",
    name: "2019 Mercedes-AMG GT",
    company: "Elite Imports",
    location: "New York, NY",
    startingBid: 9500000,
    currentBid: 10800000,
    endsIn: "02:15:00",
    status: "Live",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop",
    promotionAmount: 25000,
  },
];


const openingDate = new Intl.DateTimeFormat("en-IN", {
  day: "numeric", month: "short", timeZone: "Asia/Kolkata",
});
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
});

export function formatRupees(amount: number) {
  return rupees.format(amount);
}

export function formatOpeningDate(isoDate: string) {
  return `Opens ${openingDate.format(new Date(isoDate))}`;
}

export const upcomingAuctions = activeAuctions
  .filter((auction) => auction.id < 6)
  .map((auction, index) => ({
    ...auction,
    id: auction.id + 10,
    promotionAmount: undefined,
    status: "Upcoming" as const,
    opensAt: new Date(Date.now() + (index + 2) * 86_400_000).toISOString(),
  }));

export const auctions: Auction[] = [...activeAuctions, ...upcomingAuctions];

export function selectSponsoredAuction(listings: Auction[]) {
  return listings.reduce<Auction | undefined>((best, auction) => {
    if (auction.status === "Upcoming" || (auction.promotionAmount ?? 0) <= (best?.promotionAmount ?? 0)) {
      return best;
    }
    return auction;
  }, undefined);
}
