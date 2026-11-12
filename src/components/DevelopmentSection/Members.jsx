import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import devCaseStudies from "@/data/developmentCaseStudies";

function Members() {
  return (
    <section id="featured-projects" className="w-full py-10 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#bafc0c]">
              Selected work
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Products in the world.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-white sm:text-lg">
            A selection of projects across commerce, software, and digital
            experiences.
          </p>
        </div>

        <Carousel opts={{ align: "start", loop: false }} className="w-full">
          <CarouselContent className="-ml-3">
            {devCaseStudies.map((project) => (
              <CarouselItem
                key={project.title}
                className="min-w-0 basis-[88%] pl-3 sm:basis-1/2 lg:basis-1/3"
              >
                <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/15 bg-white/[0.025]">
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#151816] p-8 sm:p-10">
                    <img
                      src={project.logo}
                      alt={`${project.title} logo`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#bafc0c]/20 bg-[#bafc0c]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#bafc0c]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-3 break-words text-lg font-bold leading-snug text-white sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">
                      {project.dek}
                    </p>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-10 items-center gap-2 border-t border-white/15 pt-3 text-sm font-semibold text-[#bafc0c] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
                    >
                      View project
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden border-white/20 bg-[#0a0c0d] text-white hover:border-[#bafc0c] hover:bg-[#0a0c0d] hover:text-[#bafc0c] md:flex" />
          <CarouselNext className="hidden border-white/20 bg-[#0a0c0d] text-white hover:border-[#bafc0c] hover:bg-[#0a0c0d] hover:text-[#bafc0c] md:flex" />
        </Carousel>

        <div className="mt-5 flex flex-col gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.14em] text-white sm:text-sm">
            Swipe to browse on mobile
          </p>
          <Link
            to="/case-studies"
            className="inline-flex min-h-11 w-fit items-center gap-3 text-sm font-bold text-white transition-colors hover:text-[#bafc0c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
          >
            View all case studies
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Members;
