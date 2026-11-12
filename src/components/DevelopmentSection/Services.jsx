import { Braces, Check, Database, ShoppingCart, Smartphone } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile applications",
    description:
      "Bring your idea to iOS, Android, or the web with an experience designed around its users.",
    features: ["iOS and Android", "Cross-platform", "User-focused"],
  },
  {
    icon: Database,
    title: "Software and SaaS",
    description:
      "Turn a useful idea into a dependable product with room to grow and connect to your tools.",
    features: ["Cloud-based", "Scalable", "Custom workflows"],
  },
  {
    icon: ShoppingCart,
    title: "Websites and shops",
    description:
      "Give customers a clear way to discover your offer, trust your brand, and take action.",
    features: ["Online stores", "Search ready", "Conversion focused"],
  },
  {
    icon: Braces,
    title: "Custom development",
    description:
      "Build the right solution for a specific challenge, with the features your business needs.",
    features: ["Made to measure", "Flexible scope", "Your requirements"],
  },
];

function Services() {
  return (
    <section id="development-services" className="w-full pb-6 pt-10 sm:pb-8 sm:pt-12 lg:pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              What we build
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Development for real work.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-white sm:text-lg">
            Choose a starting point. We shape the details around your needs.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, description, features }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col rounded-xl border border-white/15 bg-[#151a17]/90 p-5 transition-colors duration-200 hover:border-[#bafc0c]/60 sm:p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-lg border border-[#bafc0c]/25 bg-[#bafc0c]/10">
                <Icon className="size-5 text-[#bafc0c]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold leading-snug text-white sm:text-xl xl:whitespace-nowrap">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white sm:text-base">
                {description}
              </p>
              <ul className="mt-6 grid gap-2.5 border-t border-white/15 pt-5 sm:mt-auto sm:pt-6">
                {features.map((feature) => (
                  <li key={feature} className="flex min-w-0 items-start gap-2.5 text-sm leading-snug text-white">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#bafc0c]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
