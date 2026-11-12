import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "Can I stop if the service is not right for me?",
    answer:
      "Yes. There is no long-term commitment, so you can stop at any time.",
  },
  {
    question: "Do I pay the advertising costs?",
    answer:
      "Yes. You pay the ad platforms directly. Our service fee is based on qualified leads; the advertising budget is separate.",
  },
  {
    question: "What does the campaign include?",
    answer:
      "We can manage the campaign end to end, including strategy, creative, copywriting, funnels, video, influencer campaigns, and website optimization. We agree on the scope before launch.",
  },
  {
    question: "Are the first 10 leads free?",
    answer:
      "The first 10 leads on your invoice are free, as described in our offer. We will confirm the terms for your campaign before it starts.",
  },
  {
    question: "What counts as a qualified lead?",
    answer:
      "We define the lead criteria with you before the campaign starts, so both sides know what qualifies and how results are measured.",
  },
];

function Questions() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-7 sm:mb-9">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
            Before we begin
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            The details, made clear.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
            A few practical answers about how our lead generation service works.
          </p>
        </div>

        <div className="border-t border-white/20">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const triggerId = `lead-faq-trigger-${index}`;
            const answerId = `lead-faq-answer-${index}`;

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
              Have a question about your campaign?
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white sm:text-base">
              Tell us what you are looking to achieve.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex min-h-11 shrink-0 items-center gap-3 self-start rounded-lg border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#bafc0c] hover:text-[#bafc0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c] sm:self-auto"
          >
            Contact us
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Questions;
