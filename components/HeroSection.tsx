"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  const parallaxRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Parallax
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="border-gray-200 border-b relative overflow-hidden min-h-screen snap-section flex items-center justify-center"
    >
      <div className="px-8 md:px-16 w-full relative z-10 pt-32 pb-32">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-mono text-gray-500 block mb-12 border-b border-gray-300 w-fit pb-2 uppercase tracking-widest anim-trigger">
            01 — Digital Solutions
          </span>
          <h1 className="text-[11vw] sm:text-[9vw] md:text-[7rem] leading-[0.8] font-medium text-black tracking-tight text-center w-full mb-16 anim-trigger delay-100">
            Engineering <br />{" "}
            <span className="italic text-gray-500">The Future.</span>
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto anim-trigger delay-200 font-light">
            <p className="leading-relaxed italic text-center">
              We build systems that scale. <br /> From enterprise ERPs to
              immersive web experiences.
            </p>
          </div>

          <div className="mt-24 anim-trigger delay-300">
            <button
              onClick={() => scrollToSection("work")}
              className="bg-black text-white px-12 py-5 flex items-center gap-4 text-xs font-bold hover:bg-gray-800 transition-colors uppercase tracking-widest font-sans rounded-full"
            >
              View Case Studies
              <ArrowDownRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Abstract Background Element */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-10 mix-blend-multiply">
        <img
          ref={parallaxRef}
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
          className="w-full h-[120%] object-cover object-center parallax-bg -translate-y-10 grayscale"
          alt="Texture"
        />
      </div>
    </section>
  );
}
