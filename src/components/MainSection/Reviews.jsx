import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import testimonial1 from "../../assets/Testimonials/IMG_5529.mp4";
import testimonial2 from "../../assets/Testimonials/IMG_5541.mp4";
import testimonial3 from "../../assets/Testimonials/IMG_5580.mp4";
import testimonial4 from "../../assets/Testimonials/IMG_5610.2.mp4";
import testimonial5 from "../../assets/Testimonials/IMG_5717.mp4";

import poster1 from "../../assets/Testimonials/IMG_5529.jpg";
import poster2 from "../../assets/Testimonials/IMG_5541.jpg";
import poster3 from "../../assets/Testimonials/IMG_5580.jpg";
import poster4 from "../../assets/Testimonials/IMG_5610.2.jpg";
import poster5 from "../../assets/Testimonials/IMG_5717.jpg";

const testimonialVideos = [
  {
    id: 1,
    src: testimonial1,
    poster: poster1,
    type: "video/mp4",
    title: "Client Testimonial",
  },
  {
    id: 2,
    src: testimonial5,
    poster: poster5,
    type: "video/mp4",
    title: "Client Testimonial",
  },
  {
    id: 3,
    src: testimonial3,
    poster: poster3,
    type: "video/mp4",
    title: "Client Testimonial",
  },
  {
    id: 4,
    src: testimonial4,
    poster: poster4,
    type: "video/mp4",
    title: "Client Testimonial",
  },
  {
    id: 5,
    src: testimonial2,
    poster: poster2,
    type: "video/mp4",
    title: "Client Testimonial",
  },
];

function TestimonialVideo({ video }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) videoRef.current.play();
    else videoRef.current.pause();
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const openFullscreen = () => {
    videoRef.current?.requestFullscreen?.();
  };

  return (
    <div className="relative aspect-[9/16] max-h-[680px] w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-black">
      <video
        ref={videoRef}
        className="h-full w-full cursor-pointer object-cover"
        poster={video.poster}
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onClick={togglePlay}
      >
        <source src={video.src} type={video.type} />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 to-transparent" />
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="flex size-12 items-center justify-center rounded-full bg-[#bafc0c] text-[#0a0c0d] transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPlaying ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
          >
            {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
          <button
            type="button"
            onClick={openFullscreen}
            aria-label="Fullscreen video"
            className="flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c]"
          >
            <Maximize2 className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Carousel opts={{ align: "start", loop: true }} className="mb-12 w-full touch-pan-y sm:mb-16">
          <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Client perspective
              </p>
              <h2 className="max-w-4xl text-[clamp(2rem,5vw,4.5rem)] font-black leading-[1.05] tracking-tight text-white">
                Hear it from the <em className="text-[#bafc0c]">people.</em>
              </h2>
            </div>
            <div className="hidden shrink-0 gap-3 sm:flex">
              <CarouselPrevious className="static top-auto left-auto size-11 translate-y-0 border border-white/20 bg-transparent text-white hover:border-white/50 hover:bg-white/10" />
              <CarouselNext className="static top-auto right-auto size-11 translate-y-0 border-0 bg-[#bafc0c] text-[#0a0c0d] hover:bg-[#d2ff59]" />
            </div>
          </div>

          <CarouselContent className="-ml-4">
            {testimonialVideos.map((video) => (
              <CarouselItem key={video.id} className="basis-[88%] pl-4 sm:basis-1/2 lg:basis-1/3">
                <TestimonialVideo video={video} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-5 flex items-center justify-between sm:hidden">
            <span className="text-xs text-white">Swipe to see more</span>
            <div className="flex gap-3">
              <CarouselPrevious className="static top-auto left-auto size-10 translate-y-0 border border-white/20 bg-transparent text-white hover:bg-white/10" />
              <CarouselNext className="static top-auto right-auto size-10 translate-y-0 border-0 bg-[#bafc0c] text-[#0a0c0d] hover:bg-[#d2ff59]" />
            </div>
          </div>
        </Carousel>

        {/* Trust Badges */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-12 text-center">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[#bafc0c]/60 to-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#65891c]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-[#bafc0c] border border-[#65891c]/40 bg-[#65891c]/10 px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#bafc0c]" />
              Work With Us
            </span>
            <h3 className="text-xl leading-tight sm:text-3xl md:text-4xl font-black text-white mb-4">
              Ready to join our <span className="text-[#bafc0c]">success stories</span>?
            </h3>
            <p className="text-base leading-relaxed sm:text-lg text-white mb-6 sm:mb-8 max-w-2xl mx-auto">
              Let's create your next testimonial together. Start your
              transformation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Link
                to="/lead-generation"
                className="flex w-full max-w-60 items-center justify-center rounded-lg bg-[#bafc0c] px-4 py-3 text-sm font-bold text-[#0a0c0d] shadow-[0_0_30px_rgba(186,252,12,0.3)] transition-all duration-300 hover:bg-[#a3d938] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:max-w-none sm:rounded-xl sm:px-8 sm:py-4 sm:text-base"
              >
                Start Your Project
              </Link>
              <button className="w-full max-w-60 rounded-lg border-2 border-white/20 bg-transparent px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-[#65891c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#bafc0c] sm:w-auto sm:max-w-none sm:rounded-xl sm:px-8 sm:py-4 sm:text-base">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reviews;
