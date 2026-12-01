import { AuctionDiscovery, AuctionFaq } from "@/components/home/AuctionDiscovery";
import AuctionSpotlight from "@/components/home/AuctionSpotlight";
import BuyerGuide from "@/components/home/BuyerGuide";
import ContactUs from "@/components/home/ContactUs";
import FinancePartners from "@/components/home/FinancePartners";
import UpcomingAuctions from "@/components/home/UpcomingAuctions";
import Hero from "@/components/home/Hero";
import LiveAuctions from "@/components/home/LiveAuction";

export default function Home() {
  return (
    <>
      <Hero />
      <LiveAuctions />
      <UpcomingAuctions />
      <AuctionDiscovery />
      <AuctionSpotlight />
      <BuyerGuide />
      <FinancePartners />
      <AuctionFaq />
      <ContactUs />
    </>
  );
}
