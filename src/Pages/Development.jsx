import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Members from "../components/DevelopmentSection/Members.jsx";
import Services from "../components/DevelopmentSection/Services.jsx";
import Promise from "../components/DevelopmentSection/Promise.jsx";
import FAQ from "../components/DevelopmentSection/FAQ.jsx";
import Seo from "../components/Seo";

function Development() {
  return (
    <main className="w-full overflow-hidden">
      <Seo
        title="Custom Web & Mobile Development"
        description="We design and develop tailored web and mobile applications that stand out and drive results for your business."
        keywords={[
          "web development",
          "mobile app development",
          "custom software",
          "SaaS development",
          "Stallion Advertising",
        ]}
        path="/development"
      />

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-36 sm:px-8 sm:pb-14 sm:pt-40 lg:pb-16 lg:pt-44">
        <div className="max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
            Development / From idea to launch
          </p>
          <h1 className="mt-5 max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-black leading-[0.98] tracking-tight text-white">
            Build a digital product
            <span className="block text-[#bafc0c]">that moves you forward.</span>
          </h1>
          <div className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-white sm:text-lg">
              We design and develop web apps, mobile products, and custom
              software around your users and business goals. Work with us as a
              hands-on partner from the first idea through launch.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex min-h-12 w-fit max-w-full items-center gap-3 rounded-lg bg-[#bafc0c] px-5 py-3 text-sm font-bold text-[#0a0c0d] transition-colors hover:bg-[#d2ff59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              Start a project
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-white sm:mt-12 sm:flex-row sm:justify-between">
          <span>Websites · Apps · SaaS</span>
          <span>Built around your next stage</span>
        </div>
      </section>

      <Services />
      <Promise />
      <Members />
      <FAQ />
    </main>
  );
}

export default Development;
