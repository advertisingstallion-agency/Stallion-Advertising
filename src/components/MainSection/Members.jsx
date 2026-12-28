import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";  
import Abderrahmane from "../../assets/Abderrahmane.png";
import Zakaria from "../../assets/zakaria.jpg";
import Mohamed from "../../assets/Mohamed.jpg";
import Amine from "../../assets/amine.jpg";
import Meryem from "../../assets/Meryem.jpg";
import Marwan from "../../assets/Marwan.png";
import hicham from "../../assets/hicham.png";
import unknown from "../../assets/unknown.png";
import badr from "../../assets/badr.png";
// import Said from "../../assets/said.png";
import Anass from "../../assets/anass.png";
import Salma from "../../assets/SalmaEl Ouarzazi.JPEG";
import Nada from "../../assets/NadaEz Zorzar.PNG";
import Yassmine from "../../assets/Yassmine Dhibi.PNG";

const members = [
  {
    id: 1,
    name: "Abderrahmane",
    role: "Co-Founder",
    image: Abderrahmane,
    bio: "Visionary co-founder driving strategy, innovation, and long-term growth with a strong focus on impactful digital products.",
  },
  {
    id: 2,
    name: "Zakaria",
    role: "Graphic Designer",
    image: Zakaria,
    bio: "Creative graphic designer crafting visually compelling brands through strong identity, typography, and modern design systems.",
  },
  {
    id: 9,
    name: "Bader",
    role: "Co-Founder",
    image: badr,
    bio: "Visionary co-founder driving strategy and innovation to create impactful, scalable digital products.",
  },
  {
    id: 3,
    name: "Hicham",
    role: "Senior Full Stack Developer",
    image: hicham,
    bio: "Senior full-stack developer building high-performance, scalable web applications with clean architecture and modern technologies.",
  },
  {
    id: 4,
    name: "Mohamed",
    role: "Senior Full Stack Developer",
    image: Mohamed,
    bio: "Problem-solver passionate about turning complex business needs into reliable, scalable, and secure digital solutions.",
  },
  // {
  //   id: 5,
  //   name: "Amine",
  //   role: "Sales",
  //   image: Amine,
  //   bio: "Results-driven sales specialist focused on building strong client relationships and delivering measurable business growth.",
  // },
  {
    id: 6,
    name: "Meryem",
    role: "Project Manager",
    image: Meryem,
    bio: "Organized project manager ensuring smooth execution, clear communication, and on-time delivery across all projects.",
  },
  {
    id: 14,
    name: "Anas",
    role: "Junior Full Stack Developer",
    image: Anass,
    bio: "Full-stack support across every active project, learning fast and shipping faster.",
  },
  {
    id: 7,
    name: "Marwan",
    role: "Senior Video Editor",
    image: Marwan,
    bio: "Senior video editor creating engaging visual stories through cinematic editing, motion design, and strong storytelling.",
  },
  {
    id: 7,
    name: "Ayoub",
    role: "Media Buyer",
    image: unknown,
    bio: "Strategic media buyer focused on scaling campaigns through data-driven ad optimization, audience targeting, and performance analysis across digital platforms.",
  },
  {
    id: 8,
    name: "Achraf",
    role: "Sales",
    image: unknown,
    bio: "Results-driven sales professional skilled in client acquisition, relationship management, and converting leads into long-term partnerships.",
  },
  {
    id: 10,
    name: "Salma El Ouarzazi",
    role: "Sales",
    image: Salma,
    bio: "Dynamic sales executive focused on identifying new business opportunities, nurturing client relationships, and consistently exceeding revenue targets.",
  },
  {
    id: 11,
    name: "Nada Ez Zorzar",
    role: "Sales",
    image: Nada,
    bio: "Energetic sales professional specializing in customer acquisition, relationship building, and delivering tailored solutions that drive client satisfaction.",
  },
  {
    id: 12,
    name: "Yassmine Dhibi",
    role: "Sales",
    image: Yassmine,
    bio: "Highly motivated sales specialist with a strong focus on lead conversion, negotiation, and building long-term partnerships that fuel business growth.",
  },
  // {
  //   id: 13,
  //   name: "Said",
  //   role: "Senior Software Engineer",
  //   image: Said,
  //   bio: "Senior software engineer building robust, scalable systems with a strong focus on code quality and engineering best practices.",
  // },
];

function Members() {
  return (
    <div
      className="min-h-screen py-10 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 -mt-10"
      id="Portfolio"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 md:mb-10">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white mb-3 sm:mb-4">
            Meet Our <span className="text-[#bafc0c]">Team</span>
          </h2>
          <p className="text-base leading-relaxed sm:text-lg text-white max-w-2xl mx-auto sm:px-4">
            Talented professionals dedicated to bringing your vision to life
          </p>
        </div>

        {/* Carousel Section */}
        <div className="flex justify-center items-center">
          <Carousel
            className="w-full max-w-xs touch-pan-y sm:max-w-2xl md:max-w-3xl lg:max-w-5xl"
          >
            <CarouselContent className="-ml-2 sm:-ml-4">
              {members.map((member) => (
                <CarouselItem
                  key={member.id}
                  className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-2 sm:p-3 md:p-4">
                    <div className="group relative bg-white/[0.03] border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:border-[#65891c] transition-all duration-500 hover:-translate-y-2">
                      {/* Image Container */}
                      <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* linear Overlay */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        {/* Hover Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                          <p className="text-white text-xs sm:text-sm leading-relaxed">
                            {member.bio}
                          </p>
                        </div>
                      </div>

                      {/* Info Section */}
                      <div className="p-4 sm:p-5 md:p-6 bg-white/[0.03]">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white mb-1 group-hover:text-[#bafc0c] transition-colors duration-300">
                          {member.name}
                        </h3>
                        <p className="font-mono text-white text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] break-words">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Navigation Buttons */}
            <div className="mt-4 flex justify-center gap-4 md:hidden">
              <CarouselPrevious className="static top-auto left-auto size-10 translate-y-0 border-none bg-[#65891c] text-white shadow-lg hover:bg-[#bafc0c] hover:text-[#0a0c0d]" />
              <CarouselNext className="static top-auto right-auto size-10 translate-y-0 border-none bg-[#65891c] text-white shadow-lg hover:bg-[#bafc0c] hover:text-[#0a0c0d]" />
            </div>
            <CarouselPrevious className="hidden md:flex left-0 -translate-x-8 lg:-translate-x-12 bg-[#65891c] hover:bg-[#bafc0c] text-white hover:text-[#65891c] border-none shadow-lg transition-all duration-300" />
            <CarouselNext className="hidden md:flex right-0 translate-x-8 lg:translate-x-12 bg-[#65891c] hover:bg-[#bafc0c] text-white hover:text-[#65891c] border-none shadow-lg transition-all duration-300" />
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export default Members;
