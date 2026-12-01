import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronDown } from "lucide-react";
import AuctionStepGuide from "@/components/common/AuctionStepGuide";
import { FeatureList, PageCallout, PageHero, PageLink, ProcessTimeline } from "@/components/common/InformationPage";
import { auctions } from "@/lib/auctions";
import { buyerSteps, capabilities, partnerSteps } from "@/lib/auctionGuidance";

const faqs = [
  ["How do I participate in a vehicle auction?", "Browse the catalog, open the vehicle listing, and review its auction terms and closing time. Account access and bidding on this site are currently in preview."],
  ["What documents should I prepare?", "Requirements depend on the seller and sale terms. Check what identity, payment, and vehicle transfer documents are needed before bidding."],
  ["How can my finance company get started?", "Open Finance Partners and review the registration form and onboarding steps."],
  ["How are payments handled?", "Check the payment and settlement terms for the specific auction. AutoBid’s preview does not collect payments."],
];

export default function HowItWorks() {
  return (
    <>
      <PageHero title="How It Works" description="From browsing your first listing to arranging vehicle handover, here’s how buyers and finance partners can prepare for an auction." image={auctions[0].image}>
        <PageLink to="#for-buyers" light>For buyers</PageLink><PageLink to="#for-partners">For finance partners</PageLink>
      </PageHero>
      <AuctionStepGuide steps={buyerSteps} />
      <ProcessTimeline id="for-partners" title="For Finance Partners" items={partnerSteps} image={auctions[1].image} />
      <FeatureList id="why-autobid" title="Why Choose AutoBid?" items={capabilities} dark />
      <section id="auction-faq" className="bg-white">
        <div className="container-page grid gap-7 py-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16 lg:py-18">
          <div><h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">Frequently Asked Questions</h2><p className="mt-2 text-sm text-slate-600">Get answers before you register, bid, or list vehicles.</p></div>
          <div className="divide-y divide-brand-100 border-y border-brand-100">
            {faqs.map(([question, answer]) => (
              <Disclosure key={question} as="div">
                <DisclosureButton className="group flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-bold text-brand-950 hover:text-brand-700 sm:text-base">
                  {question}<ChevronDown aria-hidden="true" className="size-4 shrink-0 text-brand-700 transition group-data-open:rotate-180" />
                </DisclosureButton>
                <DisclosurePanel className="max-w-prose pr-6 pb-4 text-sm leading-relaxed text-slate-600">{answer}</DisclosurePanel>
              </Disclosure>
            ))}
          </div>
        </div>
      </section>
      <PageCallout title="Ready to get started?" description="Explore the catalog and see what’s on the auction schedule." to="/vehicles" action="Browse vehicles" />
    </>
  );
}
