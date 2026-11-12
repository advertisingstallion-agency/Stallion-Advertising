import { ArrowRight } from "lucide-react";
import WhatWeDo from "../components/LeadSection/WhatWeDo";
import GarantieSection from "../components/LeadSection/GarantieSection";
import Questions from "../components/LeadSection/Questions";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";

function LeadGeneration() {
  return (
    <div className="relative w-full overflow-hidden">
      <Seo
        title="Lead Generation Services"
        description="Stallion Advertising builds lead generation campaigns around your business. Pay the agency fee when qualified leads arrive."
        keywords={[
          "lead generation",
          "qualified leads",
          "pay per lead",
          "inbound marketing",
          "Stallion Advertising",
        ]}
        path="/lead-generation"
      />
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,0.6fr)] lg:items-end lg:gap-16">
          <div>
            <p className="mb-7 font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              Stallion / Lead generation
            </p>
            <h1 className="max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] font-black leading-[0.98] tracking-tight text-white">
              Better leads.
              <em className="mt-2 block text-[#bafc0c]">Fairer terms.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              We plan and run campaigns that bring you qualified leads. You cover
              the ad spend; our agency fee follows results.
            </p>
            <Link
              to="/contact-us"
              className="mt-8 inline-flex min-h-12 items-center gap-4 rounded-lg bg-[#bafc0c] px-6 py-3 text-sm font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              Talk about your campaign
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-t border-white/25 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              How we work
            </p>
            <div className="mt-6 border-t border-white/15 py-5">
              <h2 className="text-lg font-bold text-white">Built for your offer</h2>
              <p className="mt-2 text-sm leading-relaxed text-white">
                Strategy, creative, and targeting shaped around your customers.
              </p>
            </div>
            <div className="border-t border-white/15 py-5">
              <h2 className="text-lg font-bold text-white">Paid on qualified leads</h2>
              <p className="mt-2 text-sm leading-relaxed text-white">
                We agree on what counts as a lead before the campaign starts.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/20 pt-5 text-xs font-medium uppercase tracking-[0.14em] text-white sm:mt-16 sm:flex-row sm:justify-between">
          <span>No long contracts</span>
          <span>Clear scope · Measurable results</span>
        </div>
      </section>
      <div>
        <WhatWeDo />
        <GarantieSection />
        <Questions />
      </div>
    </div>
  );
}

export default LeadGeneration;
