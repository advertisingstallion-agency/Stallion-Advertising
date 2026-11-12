import { Card, CardContent } from "@/components/ui/card";
import { Code2, Megaphone, TrendingUp } from "lucide-react";

function OurMissions() {
  return (
    <div className="flex h-full w-full justify-center mt-10" id="AboutUs">
      <div className="w-full max-w-7xl px-5 py-12 text-center space-y-6 sm:px-8 md:space-y-8 md:pb-20">
        <h1 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#bafc0c]">
          OUR PHYLOSOPHY
        </h1>
        <h1 className="text-xl leading-tight sm:text-2xl md:text-4xl font-black tracking-tight -mt-4 text-white">
          Driven By Results ,Fueled By Innovation
        </h1>
        <p className="text-base leading-relaxed md:text-lg max-w-3xl mx-auto text-white -mt-4">
          At Stallion Advertising, our no-cure, no-pay approach ensures you get
          results that truly matter. Success isn’t a hope—it’s a guarantee. We
          don’t simply support your journey; we run beside you, pushing your
          brand forward with power and precision.
        </p>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3 max-w-6xl">
          {/* Marketing Mastery Card */}
          <Card className="w-full text-start bg-white/[0.03] border border-white/10 rounded-2xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(186,252,12,0.35)] hover:scale-101 hover:border-[#65891c] hover:-translate-y-2 group cursor-pointer">
            <CardContent className="flex gap-2 flex-col p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#bafc0c]/30 bg-[#bafc0c]/10 text-[#bafc0c] transition-colors duration-300 group-hover:border-[#bafc0c] group-hover:bg-[#bafc0c] group-hover:text-[#111410]">
                <TrendingUp size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h1 className="font-black text-lg text-white transition-colors duration-300 group-hover:text-[#bafc0c]">
                Marketing Mastery
              </h1>
              <p className="text-sm text-white">
                Data-driven strategies designed to maximize ROI and elevate your
                brand presence across all digital channels.
              </p>
            </CardContent>
          </Card>

          {/* Technical Development Card */}
          <Card className="w-full text-start bg-white/[0.03] border border-white/10 rounded-2xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(186,252,12,0.35)] hover:scale-101 hover:border-[#65891c] hover:-translate-y-2 group cursor-pointer">
            <CardContent className="flex gap-2 flex-col p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#bafc0c]/30 bg-[#bafc0c]/10 text-[#bafc0c] transition-colors duration-300 group-hover:border-[#bafc0c] group-hover:bg-[#bafc0c] group-hover:text-[#111410]">
                <Code2 size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h1 className="font-black text-lg text-white transition-colors duration-300 group-hover:text-[#bafc0c]">
                Technical Development
              </h1>
              <p className="text-sm text-white">
                Robust web and software solutions built for scalability, speed,
                and seamless user experiences.
              </p>
            </CardContent>
          </Card>

          {/* Creative Advertising Card */}
          <Card className="w-full text-start bg-white/[0.03] border border-white/10 rounded-2xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(186,252,12,0.35)] hover:scale-101 hover:border-[#65891c] hover:-translate-y-2 group cursor-pointer">
            <CardContent className="flex gap-2 flex-col p-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#bafc0c]/30 bg-[#bafc0c]/10 text-[#bafc0c] transition-colors duration-300 group-hover:border-[#bafc0c] group-hover:bg-[#bafc0c] group-hover:text-[#111410]">
                <Megaphone size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h1 className="font-black text-lg text-white transition-colors duration-300 group-hover:text-[#bafc0c]">
                Creative Advertising
              </h1>
              <p className="text-sm text-white">
                Compelling campaigns that capture attention and convert viewers
                into loyal customers.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default OurMissions;
