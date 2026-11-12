import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "Can I customize my payment plan?",
    answer:
      "Absolutely. We can tailor payment schedules to suit your needs, including flexible monthly installments.",
  },
  {
    question: "What does it cost to build an app or software?",
    answer:
      "Pricing starts at 30k and varies based on project complexity, features, and customization requirements.",
  },
  {
    question: "How long does a project usually take?",
    answer:
      "On average, expect a development timeline of 4–8 months. The timeline depends on your project's scope and requirements.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. We provide post-launch support to keep your application performing well and help it evolve with your needs.",
  },
  {
    question: "Can you integrate third-party tools and services?",
    answer:
      "Yes. We integrate third-party APIs and services to extend your product's functionality and improve the user experience.",
  },
  {
    question: "Can the solution scale as my business grows?",
    answer:
      "Yes. We design for growth, so the product can expand and adapt as your business changes.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="development-faq" className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-7 sm:mb-9">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
            Common questions
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            The details, made clear.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
            What to expect when planning your product with our team.
          </p>
        </div>

        <div className="border-t border-white/20">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const triggerId = `development-faq-trigger-${index}`;
            const answerId = `development-faq-answer-${index}`;

            return (
              <div key={faq.question} className="border-b border-white/20">
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold leading-snug text-white transition-colors hover:text-[#bafc0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#bafc0c] sm:gap-5 sm:py-5 sm:text-lg"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`size-5 shrink-0 text-[#bafc0c] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-4 pr-7 text-sm leading-relaxed text-white sm:pb-5 sm:pr-8 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Have a project in mind?
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white sm:text-base">
              Tell us what you want to build and we’ll discuss the next step.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-3 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#bafc0c] hover:text-[#bafc0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
          >
            Contact us
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
