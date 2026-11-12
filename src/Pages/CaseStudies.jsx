import React, { useState, useEffect } from "react";
import { Rocket, ArrowRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import collabLogos from "../data/collabLogos";
import Reviews from "../components/MainSection/Reviews";
import devCaseStudies from "../data/developmentCaseStudies";

import talkFrenchLogo from "../assets/STALLION ADVERTISING case studies/Talk French Canada/logo.svg";

import msLandLogo from "../assets/STALLION ADVERTISING case studies/MSLAND/logo.jpeg";
import msLandImg1 from "../assets/STALLION ADVERTISING case studies/MSLAND/Capture d_écran 2026-08-25 155555.png";
import msLandImg2 from "../assets/STALLION ADVERTISING case studies/MSLAND/Capture d_écran 2026-08-25 155900.png";
import msLandImg3 from "../assets/STALLION ADVERTISING case studies/MSLAND/Capture d_écran 2026-08-25 160007.png";

import harmonyLogo from "../assets/STALLION ADVERTISING case studies/HarmonyCure/logo.jpeg";
import harmonyImg1 from "../assets/STALLION ADVERTISING case studies/HarmonyCure/Capture d_écran 2026-08-25 160501.png";
import harmonyImg2 from "../assets/STALLION ADVERTISING case studies/HarmonyCure/Capture d_écran 2026-08-25 160951.png";

import quadLogo from "../assets/STALLION ADVERTISING case studies/QuadVenture Agadir/logo.jpeg";
import quadImg1 from "../assets/STALLION ADVERTISING case studies/QuadVenture Agadir/Capture d_écran 2026-08-25 161310.png";
import quadImg2 from "../assets/STALLION ADVERTISING case studies/QuadVenture Agadir/Capture d_écran 2026-08-25 161818.png";

import sosHouseLogo from "../assets/STALLION ADVERTISING case studies/sos house /WhatsApp Image 2026-08-19 at 10.06.31.jpeg";
import sosHouseImg1 from "../assets/STALLION ADVERTISING case studies/sos house /Screenshot 2026-08-26 151641.png";


const adsCaseStudies = [
  // {
  //   tags: ["Influencer", "Content Strategy", "Paid Media"],
  //   title: "Petthrive",
  //   dek: "Turning a regulated supplement brand into a creator led trust engine",
  //   paragraphs: [
  //     "Petthrive needed to grow awareness for a pet supplement brand in a category where hard selling does not work.",
  //     "We rebuilt the content strategy around creator led proof, real pet parent storytelling, and softer product education.",
  //     "Instead of relying on aggressive claims, we helped Petthrive create content that felt more human, more trusted, and more native to social.",
  //     "The strongest performing posts had clear hooks, subtle branding, and creator first storytelling. From there, we used lean Meta spend to amplify the content that was already working.",
  //   ],
  //   stats: [
  //     { value: "1.5m", label: "Views" },
  //     { value: "650k", label: "Reach" },
  //     { value: "$3.18", label: "Cost per follow" },
  //   ],
  // },
  {
    logo: talkFrenchLogo,
    fiche: [
      { label: "Sector", value: "Language education" },
      { label: "Market", value: "New immigrants to Canada" },
      {
        label: "Built",
        value:
          "Short-form creative, VSL landing page, booking system, sales process",
      },
      { label: "Starting point", value: "No traffic, no revenue" },
    ],
    tags: ["VSL", "Paid Ads", "Sales System"],
    title: "Talk French Canada",
    dek: "From a standing start to a booked sales calendar",
    paragraphs: [
      "Talk French Canada teaches French to immigrants building a life in Canada. When they came to us the academy existed, but the demand engine did not: no traffic, no revenue, and no route from someone's curiosity to an enrolment.",
      "So we built the whole path. Reels did the cold work of finding people who were already looking. A VSL landing page carried the pitch properly instead of asking a paragraph of copy to do it. A booking system moved qualified prospects straight into the calendar, and the sales approach was rebuilt around a simple advantage: nobody arrives on a call without already understanding the offer.",
      "Six months later the academy was no longer guessing at its month. It was running on a system it could forecast against.",
    ],
    stats: [
      { value: "$118,200", label: "Revenue in the first six months" },
      { value: "$0", label: "Revenue when we started" },
      { value: "4", label: "Systems built from scratch" },
    ],
  },
  {
    logo: msLandLogo,
    images: [msLandImg1, msLandImg2, msLandImg3],
    fiche: [
      { label: "Sector", value: "Consumer electronics & POS hardware" },
      { label: "Market", value: "Morocco" },
      {
        label: "Built",
        value: "Custom CRM for order status and customer journey tracking",
      },
      {
        label: "The problem",
        value: "Two of the most price-competitive categories in the country",
      },
    ],
    tags: ["Paid Ads", "Custom CRM", "Sales System"],
    title: "Ms Land",
    dek: "Winning on tracking in a category that competes on price",
    paragraphs: [
      "Ms Land sells laptops and cash drawers, two of the most contested gadget categories in Morocco, where a buyer can compare five sellers in about a minute and margin gets squeezed from both ends.",
      "Ads alone were never going to hold that. We built them a custom CRM so every order carried its own record: where the lead came from, which stage the customer was sitting in, and what actually happened after the sale. Once that was visible, the decisions got obvious: pull spend off the traffic that stalled, push it into what closed, and fix the points in the journey where orders were quietly dying.",
      "Ms Land has sold out its stock twice since we started.",
    ],
    stats: [
      { value: "10X", label: "Return on ad spend" },
      { value: "2", label: "Full stock sell-outs" },
    ],
  },
  {
    logo: harmonyLogo,
    images: [harmonyImg1, harmonyImg2],
    fiche: [
      { label: "Sector", value: "Supplements: hair, skin, weight loss" },
      { label: "Market", value: "Women" },
      {
        label: "Built",
        value:
          "Creator testing program, Meta scaling on proven creative, segmented email",
      },
      { label: "Timeframe", value: "12 months, in three phases" },
    ],
    tags: ["Influencer Marketing", "Paid Ads", "Email Marketing"],
    title: "Harmony Cure",
    dek: "A creator list that earned its way into the ad account",
    paragraphs: [
      "Harmony Cure sells hair, skin and weight-loss supplements for women, a category where every brand makes the same promise and the buyer has already heard all of it. A standard strategy gets you standard results, which here means none.",
      "We ran the first six months as a testing program instead: work through as many creators as possible and find the ones whose content converted on its own, without spend behind it. That produced a list, and the list became the raw material for everything after. The winning creators went into Meta as paid creative, so scale was built on assets that had already proven themselves for free rather than on guesses about what might work.",
      "With traffic compounding, we segmented the email list by buying behaviour and ran campaigns against it. Twelve months of that sequence returned $115,000.",
    ],
    stats: [
      { value: "$115,000", label: "Revenue in 12 months" },
      { value: "6", label: "Months of creator testing before scaling" },
      { value: "3", label: "Channels compounding on one creative list" },
    ],
  },
  {
    logo: quadLogo,
    images: [quadImg1, quadImg2],
    fiche: [
      { label: "Sector", value: "Adventure & leisure rentals" },
      { label: "Market", value: "Morocco" },
      {
        label: "Built",
        value: "Paid acquisition mapped to CRM demand data",
      },
      { label: "Timeframe", value: "One month" },
    ],
    tags: ["Paid Ads", "CRM", "Sales System"],
    title: "QuadVenture",
    dek: "Same fleet, nearly four times the monthly revenue",
    paragraphs: [
      "QuadVenture rents quads and buggies to riders looking for a day out. Before us, the business averaged 55 reservations a month at an average order value of 950 MAD, steady, but spending and pricing as if every day and every machine were the same.",
      "They weren't. We used the CRM as a demand map: which days filled first, which machines people actually asked for by name, where bookings clustered. Spend went into real demand instead of being spread evenly across the week and the fleet, and packaging followed the same data.",
      "Inside a single month, reservations more than doubled and average order value rose 79%, taking monthly bookings from 52,250 MAD to 204,000 MAD.",
    ],
    stats: [
      { value: "55 → 120", label: "Reservations per month" },
      { value: "950 → 1,700", label: "Average order value, MAD" },
      { value: "3.9X", label: "Monthly booking revenue" },
    ],
  },
  {
    logo: sosHouseLogo,
    images: [sosHouseImg1],
    fiche: [
      { label: "Sector", value: "Plumbing & electrical services" },
      { label: "Market", value: "Luxembourg" },
      {
        label: "Built",
        value:
          "Google Ads split by urgency: calls for emergencies, forms for quotes",
      },
      { label: "Channel", value: "Google Ads only" },
    ],
    tags: ["Google Ads", "Lead Generation"],
    title: "SOS House",
    dek: "Meeting intent at the exact moment it appears",
    paragraphs: [
      "SOS House handles plumbing and electrical work in Luxembourg. Nobody browses for an emergency plumber. They search, and they hire whoever answers first, which makes this a search problem, not an awareness problem.",
      "We put the whole budget into Google Ads and split the intent in two. Urgent jobs were routed to calls, where response speed decides the sale outright. Less urgent work went to email and forms, where a considered quote wins instead. One channel, two paths, and nothing spent on audiences that were never going to book this week.",
      "$30,000 of ad spend returned $450,000 in revenue.",
    ],
    stats: [
      { value: "$450,000", label: "Revenue generated" },
      { value: "$30,000", label: "Total ad spend" },
      { value: "18X", label: "Return on ad spend" },
    ],
  },
];

function CaseStudyCard({ study, onImageClick }) {
  return (
    <div className="bg-white/[0.03] rounded-2xl border border-white/10 hover:border-[#65891c] transition-all duration-500 hover:shadow-[0_0_40px_rgba(186,252,12,0.15)] overflow-hidden">
      <div className="p-5 sm:p-8 lg:p-10">
        <div
          className={`grid gap-6 sm:gap-8 ${study.fiche ? "lg:grid-cols-[240px_1fr]" : ""}`}
        >
          {study.fiche && (
            <aside className="bg-white/[0.03] border-t-2 border-[#bafc0c] rounded-lg p-5 self-start space-y-4">
              {study.logo && (
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center p-3 mb-1">
                  <img
                    src={study.logo}
                    alt={`${study.title} logo`}
                    className="w-full h-full object-contain rounded"
                  />
                </div>
              )}
              {study.fiche.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-gray-200 mt-1 leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </aside>
          )}

          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-bold text-[#e3e6de] bg-[#bafc0c]/20 px-3 py-1.5 rounded-full uppercase tracking-wider border border-[#65891c]/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-4">
              {study.title}
              {study.dek && (
                <span className="block text-base sm:text-lg md:text-xl font-medium text-gray-400 mt-1">
                  {study.dek}
                </span>
              )}
            </h3>

            <div className="space-y-4 mb-8">
              {study.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-300 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            {study.stats && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-white/10">
                {study.stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="block text-xl sm:text-2xl lg:text-3xl font-black text-[#bafc0c]">
                      {stat.value}
                    </span>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {study.images && study.images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6">
                {study.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() =>
                      onImageClick(img, `${study.title} screenshot ${i + 1}`)
                    }
                    className="group relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-black/40 cursor-zoom-in"
                  >
                    <img
                      src={img}
                      alt={`${study.title} screenshot ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {study.link && (
              <div className="pt-6 border-t border-white/10">
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#bafc0c] hover:text-white transition-colors duration-300"
                >
                  Visit live site
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseStudies() {
  const [category, setCategory] = useState("ads");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const categories = [
    { key: "ads", label: "MARKETING", data: adsCaseStudies },
    {
      key: "development",
      label: "SOFTWARE ENGINEERING",
      data: devCaseStudies,
    },
  ];

  const active = categories.find((c) => c.key === category);

  return (
    <div className="w-full">
      <Seo
        title="Case Studies"
        description="Real results from our Ads and Development departments at Stallion Advertising."
        keywords={["case studies", "results", "Stallion Advertising"]}
        path="/case-studies"
      />

      {/* Hero */}
      <div className="w-full relative pb-32 sm:pb-44 pt-32 sm:pt-44 overflow-hidden">
        {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/video-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#0a0c0d]/50" />

        {/* <div
          className="hidden sm:block absolute top-32 left-10 w-16 h-16 border-4 border-[#65891c]/20 rounded-lg rotate-12 animate-float"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="hidden sm:block absolute top-48 right-16 w-12 h-12 border-4 border-[#bafc0c]/30 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        ></div> */}

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-6 md:space-y-8">
          <div className="inline-block animate-fade-in-up">
            <span className="text-xs font-bold text-[#a7de39] bg-[#bafc0c]/20 px-4 py-2 rounded-full uppercase tracking-wider border border-[#65891c]/20">
              Case Studies
            </span>
          </div>

          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-black tracking-tight animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            RESULTS FROM OUR MARKETING
            <span className="block text-[#bafc0c] mt-2">
              &amp; SOFTWARE ENGINEERING WORK
            </span>
          </h1>

          <p
            className="text-base sm:text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            A look at what we built for real clients, and what it produced.
          </p>
        </div>
      </div>

      {/* Infinite scrolling ticker band */}
      <div className="relative  mb-20 w-full overflow-hidden border-t border-white/10 backdrop-blur-xl pt-6 pb-3">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((rep) => (
            <div
              key={rep}
              className="flex items-center shrink-0"
              aria-hidden={rep === 1}
            >
              {collabLogos.map((logo, i) => (
                <div
                  key={i}
                  className="flex  items-center justify-center w-24 sm:w-28 h-10 sm:h-12 mx-1 sm:mx-2 shrink-0"
                >
                  <img
                    src={logo}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Category toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wide sm:tracking-wider transition-all duration-300 border-2 ${
                category === c.key
                  ? "bg-[#bafc0c] text-[#0a0c0d] border-[#bafc0c] shadow-[0_0_20px_rgba(186,252,12,0.35)]"
                  : "bg-transparent text-white border-white/20 hover:border-[#65891c]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:gap-8 pb-16 sm:pb-24">
          {active.data.length > 0 ? (
            active.data.map((study, i) => (
              <CaseStudyCard
                key={i}
                study={study}
                onImageClick={(src, alt) => setLightbox({ src, alt })}
              />
            ))
          ) : (
            <div className="bg-white/[0.03] rounded-2xl border border-white/10 p-8 sm:p-10 text-center">
              <p className="text-gray-300 font-medium">
                {active.label} case studies are coming soon.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Video testimonials */}
      <Reviews />

      {/* CTA */}
      {/* <div className="w-full py-12 sm:py-16 lg:py-20 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Want to be our next case study?
          </h2>
          <Link to="/contact-us">
            <button className="group cursor-pointer relative px-8 py-4 bg-[#bafc0c] text-[#0a0c0d] font-bold rounded-xl hover:bg-[#a3d938] transition-all duration-300 shadow-[0_0_30px_rgba(186,252,12,0.35)] hover:shadow-[0_0_40px_rgba(186,252,12,0.55)] hover:scale-105 flex items-center gap-3 mx-auto overflow-hidden">
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></span>
              <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>Book a Call</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div> */}

      {/* Image lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-999 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#bafc0c] hover:text-[#0a0c0d] hover:border-[#bafc0c] transition-colors duration-300"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full object-contain rounded-lg shadow-[0_25px_80px_-15px_rgba(0,0,0,0.8)] cursor-default"
          />
        </div>
      )}
    </div>
  );
}

export default CaseStudies;
