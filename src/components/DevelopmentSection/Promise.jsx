import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Code,
  DollarSign,
  Layout,
  Rocket,
  TrendingDown,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const benefits = [
  {
    icon: DollarSign,
    title: "Reduce manual costs",
    description: "Cut repeat work and wasteful manual processes.",
  },
  {
    icon: Bot,
    title: "Automate routine work",
    description: "Let software handle recurring tasks consistently.",
  },
  {
    icon: TrendingDown,
    title: "Use your team well",
    description: "Give people more time for work that needs their expertise.",
  },
  {
    icon: Rocket,
    title: "Make room to grow",
    description: "Scale processes without adding the same work each time.",
  },
];

const approach = [
  {
    icon: Layout,
    title: "User experience",
    description:
      "We shape the product around the people who will use it and the actions they need to take.",
  },
  {
    icon: Code,
    title: "Sound engineering",
    description:
      "We choose practical technology and build for speed, reliability, and future changes.",
  },
  {
    icon: BarChart3,
    title: "Useful measurement",
    description:
      "We help you understand performance and make decisions with clear data.",
  },
];

function PromiseSection() {
  return (
    <section className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 border-y border-white/20 py-8 sm:py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              Built for efficiency
            </p>
            <p className="mt-5 text-5xl font-black leading-none tracking-tight text-[#bafc0c] sm:text-6xl lg:text-7xl">
              €100K+
            </p>
            <p className="mt-2 text-lg font-bold text-white">Potential annual savings</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white sm:text-base">
              The right automation can reduce time spent on repetitive work and
              avoid unnecessary operating costs. Actual savings depend on your
              processes and scope.
            </p>
          </div>

          <div>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Software should make work easier to run.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              We look for the repeated steps and bottlenecks first, then build
              tools that fit how your business actually works.
            </p>

            <div className="mt-6 grid gap-x-8 border-t border-white/15 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, description }) => (
                <article key={title} className="flex min-w-0 gap-3 border-b border-white/15 py-4">
                  <Icon className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-snug text-white sm:text-base">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white">{description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-5 flex gap-2 text-sm leading-relaxed text-white sm:text-base">
              <Check className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
              We identify the right tasks to automate with you before we build.
            </p>
            <Link
              to="/contact-us"
              className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-lg bg-[#bafc0c] px-5 py-3 text-sm font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              Talk through an idea
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="pt-9 sm:pt-11">
          <div className="mb-6 sm:mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              Our approach
            </p>
            <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">
              The things we build around.
            </h2>
          </div>
          <div className="grid gap-0 border-t border-white/20 md:grid-cols-3 md:gap-8">
            {approach.map(({ icon: Icon, title, description }) => (
              <article key={title} className="min-w-0 border-b border-white/20 py-5 md:border-b-0 md:py-6">
                <div className="flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                  <h3 className="font-bold text-white sm:text-lg">{title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white sm:text-base">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromiseSection;
