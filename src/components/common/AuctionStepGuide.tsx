import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { InformationItem } from "./InformationPage";

export default function AuctionStepGuide({ steps }: { steps: InformationItem[] }) {
  return (
    <section id="for-buyers" className="container-page py-10 sm:py-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight text-brand-950 sm:text-3xl">For Buyers</h2>
        <Link to="/vehicles" className="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline">Browse vehicles <ArrowRight aria-hidden="true" className="size-4" /></Link>
      </div>
      <TabGroup className="grid overflow-hidden rounded-2xl border border-brand-100 lg:grid-cols-[15rem_1fr]" vertical>
        <TabList aria-label="Buyer steps" className="grid divide-y divide-brand-100 bg-brand-50">
          {steps.map(({ title }, index) => (
            <Tab key={title} className="flex items-center gap-3 border-l-4 border-transparent px-3 py-2.5 text-left text-sm font-bold text-brand-950 transition hover:bg-brand-100 data-selected:border-accent-500 data-selected:bg-white sm:px-4 sm:py-3">
              <span className="font-mono text-xs font-semibold text-brand-600">{String(index + 1).padStart(2, "0")}</span>
              {title}
            </Tab>
          ))}
        </TabList>
        <TabPanels className="grid min-h-40 bg-brand-950 text-white">
          {steps.map(({ title, description, icon: Icon }) => (
            <TabPanel key={title} className="relative isolate flex flex-col justify-center overflow-hidden p-5 sm:p-8 lg:p-10">
              <Icon aria-hidden="true" strokeWidth={0.75} className="pointer-events-none absolute -bottom-12 -right-7 -z-10 size-48 -rotate-12 text-brand-300/20 sm:size-64" />
              <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-100 sm:text-base">{description}</p>
            </TabPanel>
          ))}
        </TabPanels>
      </TabGroup>
    </section>
  );
}
