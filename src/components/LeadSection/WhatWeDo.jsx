import { ArrowDownRight } from "lucide-react";

const services = [
  "Strategic planning and execution",
  "A dedicated team managing the campaign",
  "Lead capture and follow-up automation",
  "Clear quality criteria agreed in advance",
];

function WhatWeDo() {
  return (
    <section id="process" className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-9 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.85fr)] lg:items-center lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
            What we take off your plate
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            You focus on the conversations. We build the pipeline.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white sm:text-lg">
            From the first campaign plan to the lead handoff, our team manages
            the work that helps the right prospects find you.
          </p>

          <ul className="mt-6 border-t border-white/20">
            {services.map((service) => (
              <li
                key={service}
                className="flex min-w-0 gap-3 border-b border-white/15 py-3 text-sm leading-relaxed text-white sm:gap-4 sm:py-3.5 sm:text-base"
              >
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#bafc0c]" aria-hidden="true" />
                {service}
              </li>
            ))}
          </ul>

          <a
            href="#guarantee"
            className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-white transition-colors hover:text-[#bafc0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
          >
            See how our terms work
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <figure className="relative aspect-[4/3] min-h-0 overflow-hidden rounded-xl border border-white/15 bg-[#151816] sm:aspect-[5/4] lg:aspect-[4/5]">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=1400&fit=crop"
            alt="A team working together around a table"
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0d]/85 via-[#0a0c0d]/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
            <span className="max-w-xs text-lg font-semibold leading-snug text-white sm:text-xl">
              One team, from campaign plan to lead handoff.
            </span>
            <span className="mb-1 h-px w-12 shrink-0 bg-[#bafc0c]" aria-hidden="true" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export default WhatWeDo;
