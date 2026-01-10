"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.2}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen h-full bg-[#F4F4F4] flex flex-col justify-end pb-20 md:pb-15 px-6 md:px-0 overflow-hidden"
    >
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.5'/%3E%3C/svg%3E")` }} 
      />
      
      {/* Very Subtle Vignette */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.03)_100%)] pointer-events-none" />

      {/* Main Content Grid */}
      <div className="w-full h-full max-w-[85%] md:max-w-[80%] mx-auto relative z-10 flex flex-col md:flex-row gap-12 md:gap-24 items-start md:items-end justify-end md:justify-end pb-12 md:pb-0">
        
        {/* Left Column: Title */}
        <div className="flex flex-col items-start w-full">
            <span className="block font-mono text-[0.6rem] tracking-widest text-neutral-400 mb-2">/ HOME /</span>
            <h1 className="leading-[0.8] md:leading-[0.75] font-bold tracking-tighter text-black flex flex-col items-start">
                <div className="overflow-hidden">
                    <span className="block text-[18vw] md:text-[7rem] animate-slide-up-enter opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>Innovate</span>
                </div>
                {/* <div className="overflow-hidden -mt-[1vw] md:-mt-4">
                    <span className="block text-[6vw] md:text-[6rem] animate-slide-up-enter opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>&</span>
                </div> */}
                <div className="overflow-hidden -mt-[4vw] md:-mt-4">
                    <span className="block text-[18vw] md:text-[7rem] animate-slide-up-enter opacity-0" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>Create.</span>
                </div>
            </h1>
        </div>

        {/* Right Column: Description & CTA */}
        <div className="flex flex-col w-full items-start md:items-end md:pl-12 pb-2">
            <span className="block font-mono text-[0.5rem] tracking-widest text-neutral-400 mb-2">/ WHAT WE DO /</span>
            <div className="max-w-[240px] text-left md:text-justify animate-slide-up-enter opacity-0" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                <span className="font-medium leading-[1.3] text-[18px] text-neutral-600 tracking-tight">
                   We combine strategy, design, and technology to build solutions that solve real business problems.
                </span>
            </div>
        </div>

      </div>
    </section>
  );
}
