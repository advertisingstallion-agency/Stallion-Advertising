import { useRef } from "react";
import { ArrowRight, Rocket, Code } from "lucide-react";
import { Link } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import collabLogos from "../../data/collabLogos";

function Hero({ animate }) {
  const heroRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);

  // Hide all hero content immediately on mount
  useGSAP(
    () => {
      gsap.set([topBarRef.current, bottomBarRef.current], {
        autoAlpha: 0,
        y: 30,
      });
      gsap.set(".ln > span", { yPercent: 110 });
    },
    { scope: heroRef },
  );

  // Animate in when loading screen completes
  useGSAP(
    () => {
      if (!animate) return;
      gsap
        .timeline()
        .to(topBarRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .to(
          ".ln > span",
          { yPercent: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" },
          "-=0.3",
        )
        .to(
          bottomBarRef.current,
          { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.4",
        );
    },
    { scope: heroRef, dependencies: [animate] },
  );

  return (
    <div ref={heroRef} className="w-full relative overflow-hidden">
      <div className="relative pb-20 overflow-hidden">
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

        {/* Ambient blobs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#65891c]/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-40 left-20 w-96 h-96 bg-[#bafc0c]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>

        {/* Grid pattern overlay */}
        {/* <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(#bafc0c 1px, transparent 1px), linear-gradient(90deg, #bafc0c 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div> */}

        {/* Content */}
        <div className="relative z-10 space-y-6 px-5 pb-20 pt-24 text-center sm:px-8 sm:pt-28 md:space-y-8">
          {/* Top bar — badge */}
          <div ref={topBarRef} className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#65891c]/40 bg-[#65891c]/10 text-[#bafc0c] font-mono text-[10px] tracking-[0.12em] uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bafc0c]" />
              360° Marketing Agency
            </span>
          </div>

          {/* Title with .ln > span structure for GSAP clip reveal */}
          <h1 className="mx-auto max-w-full text-[clamp(1.35rem,6vw,1.875rem)] leading-[1.15] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white">
            <div className="ln">
              <span className="block">ACCELERATE YOUR GROWTH</span>
            </div>
            <div className="ln">
              <span className="block">WITH</span>
            </div>
            <div className="ln">
              <span className="block text-[#bafc0c] mt-1 sm:mt-2">
                STALLION ADVERTISING
              </span>
            </div>
          </h1>

          {/* Bottom bar — subheading + CTAs + accent */}
          <div ref={bottomBarRef} className="space-y-6">
            <p className="text-base sm:text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed">
              We Are A 360° Agency Empowering Businesses To Thrive In The
              Digital Landscape Through Innovative Marketing, Development And
              Advertising Solutions
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 items-center mb-6">
              <Link
                to="/lead-generation"
                className="flex w-full max-w-60 items-center justify-center gap-2 rounded-lg bg-[#bafc0c] px-4 py-3 text-sm font-bold text-[#0a0c0d] shadow-[0_0_30px_rgba(186,252,12,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:max-w-none sm:gap-3 sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                <Rocket className="size-4 sm:size-5" />
                <span>Lead Generation</span>
                <ArrowRight className="size-4 sm:size-5" />
              </Link>
              <Link
                to="/development"
                className="flex w-full max-w-60 items-center justify-center gap-2 rounded-lg border-2 border-[#65891c] bg-transparent px-4 py-3 text-sm font-bold text-[#bafc0c] shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c] sm:w-auto sm:max-w-none sm:gap-3 sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                <Code className="size-4 sm:size-5" />
                <span>Development</span>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-20 bg-linear-to-r from-transparent to-[#65891c]"></div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-[#bafc0c] animate-pulse"></div>
                <div
                  className="w-2 h-2 rounded-full bg-[#65891c] animate-pulse"
                  style={{ animationDelay: "0.3s" }}
                ></div>
                <div
                  className="w-2 h-2 rounded-full bg-[#bafc0c] animate-pulse"
                  style={{ animationDelay: "0.6s" }}
                ></div>
              </div>
              <div className="h-px w-20 bg-linear-to-l from-transparent to-[#65891c]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite scrolling ticker band */}
      <div className="relative w-full overflow-hidden border-t border-white/10 backdrop-blur-xl pt-6 pb-3">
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
                  className="flex items-center justify-center w-24 sm:w-28 h-10 sm:h-12 mx-1 sm:mx-2 shrink-0"
                >
                  <img
                    src={logo}
                    alt=""
                    className="max-h-full max-w-full object-contain "
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <style>{`
          @keyframes gradient {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          .animate-gradient { animation: gradient 3s ease infinite; }
        `}</style>
      </div>
    </div>
  );
}

export default Hero;
