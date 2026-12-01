import { Building2, CarFront, CheckCircle2, CreditCard, Gavel, KeyRound, ReceiptText, Search, ShieldCheck, Trophy } from "lucide-react";

export const buyerSteps = [
  { title: "Browse vehicles", description: "Compare listings, seller details, locations, and opening bids.", icon: Search },
  { title: "Place a bid", description: "Review the auction terms and decide your maximum bid before bidding opens.", icon: Gavel },
  { title: "Win the auction", description: "Check the result when the auction closes and review the next steps for the winning bidder.", icon: Trophy },
  { title: "Complete payment", description: "Confirm the final amount and follow the payment instructions in the sale terms.", icon: CreditCard },
  { title: "Arrange collection", description: "Confirm the handover documents and coordinate pickup or transport with the seller.", icon: KeyRound },
];

export const partnerSteps = [
  { title: "Register your company", description: "Share your business and contact details through the partner enquiry form.", icon: Building2 },
  { title: "Verify your details", description: "Confirm which business and vehicle documents are required for onboarding.", icon: ShieldCheck },
  { title: "Prepare vehicle listings", description: "Gather vehicle details, clear photos, and documentation for each listing.", icon: CarFront },
  { title: "Run the auction", description: "Agree on the schedule and sale terms before opening the auction to bidders.", icon: Gavel },
  { title: "Settle the sale", description: "Reconcile proceeds and confirm handover after the auction closes.", icon: ReceiptText },
];

export const capabilities = [
  { title: "Clear listing details", description: "See vehicle, seller, and location information together.", icon: CarFront },
  { title: "Visible bidding information", description: "Check starting bids, current bids, and closing times where available.", icon: Gavel },
  { title: "Browse by location", description: "Narrow your search around pickup and transport needs.", icon: Search },
  { title: "Buyer and partner guidance", description: "Find practical steps from listing through handover.", icon: CheckCircle2 },
  { title: "Plan the total cost", description: "Allow for fees, transport, and paperwork when setting your limit.", icon: ReceiptText },
];
