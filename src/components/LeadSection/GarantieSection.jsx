import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const terms = [
  "Our agency fee is tied to qualified leads",
  "You pay advertising costs directly",
  "Leads are not resold to other businesses",
  "No long-term contract; stop when you choose",
];

function GarantieSection() {
  return (
    <section id="guarantee" className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 border-y border-white/20 py-8 sm:py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-12">
          <div className="flex flex-col items-start">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              A clearer agreement
            </p>
            <p className="mt-4 text-6xl font-black leading-none tracking-tight text-[#bafc0c] sm:text-7xl lg:text-8xl">
              100%
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white sm:text-base">
              Focused on qualified leads, with the terms agreed before launch.
            </p>
          </div>

          <div>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our fee follows results. Your ad budget stays clear.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              You pay the advertising costs directly. Our service fee is based
              on qualified leads, with the criteria and campaign scope set
              together before we begin.
            </p>

            <ul className="mt-6 grid gap-x-6 border-t border-white/15 sm:grid-cols-2">
              {terms.map((term) => (
                <li
                  key={term}
                  className="flex min-w-0 items-start gap-3 border-b border-white/15 py-3 text-sm leading-relaxed text-white sm:text-base"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                  {term}
                </li>
              ))}
            </ul>

            <Link
              to="/contact-us"
              className="mt-6 inline-flex min-h-12 max-w-full items-center gap-3 rounded-lg bg-[#bafc0c] px-5 py-3 text-sm font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:gap-4 sm:px-6 sm:text-base"
            >
              Discuss your campaign
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GarantieSection;
