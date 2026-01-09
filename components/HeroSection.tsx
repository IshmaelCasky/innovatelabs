"use client";

import React, { useEffect, useRef } from "react";
import { ArrowDownRight, Globe, Cpu, Zap } from "lucide-react";

interface HeroSectionProps {
  scrollToSection: (id: string) => void;
}

export default function HeroSection({ scrollToSection }: HeroSectionProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="border-gray-200 border-b relative overflow-hidden min-h-screen snap-section flex items-center justify-center bg-white"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] z-0 pointer-events-none"></div>
      
      {/* Radial Gradient Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gray-100/50 rounded-full blur-3xl -z-10 pointer-events-none mix-blend-multiply opacity-50"></div>

      {/* Status Indicators (Technical/Engineering Vibe) */}
      <div className="absolute top-32 left-8 md:left-16 hidden md:flex flex-col gap-4 z-20 anim-trigger">
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-gray-400">
            <Globe size={12} />
            <span>SFO • 37.7749° N</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-gray-400">
            <Cpu size={12} />
            <span>Sys: Online</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-gray-400">
            <Zap size={12} />
            <span>Lat: 12ms</span>
        </div>
      </div>

      <div className="px-8 md:px-16 w-full relative z-10 pt-32 pb-32">
        <div className="flex flex-col items-center text-center">
          
          {/* Label */}
          <span className="text-xs font-mono text-gray-500 block mb-12 border-b border-gray-300 w-fit pb-2 uppercase tracking-widest anim-trigger">
            01 — Digital Solutions
          </span>

          {/* Main Title */}
          <h1 className="text-[12vw] md:text-[8rem] leading-[0.85] font-medium text-black tracking-tighter text-center w-full mb-12 anim-trigger delay-100">
            Engineering <br />
            <span className="italic font-light text-gray-400 relative inline-block">
                The Future
                {/* Underline Accent */}
                <svg className="absolute w-full h-3 -bottom-2 left-0 text-black" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-16 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto anim-trigger delay-200 font-light mb-16">
            <p className="leading-relaxed">
              We build systems that scale. From enterprise ERPs to immersive web experiences, bridging the gap between complexity and clarity.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 items-center anim-trigger delay-300">
            <button
              onClick={() => scrollToSection("work")}
              className="bg-black text-white px-10 py-4 flex items-center gap-4 text-xs font-bold hover:bg-gray-800 transition-colors uppercase tracking-widest font-sans rounded-full group"
            >
              View Case Studies
              <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </button>
            <button
                onClick={() => scrollToSection("contact")} 
                className="px-10 py-4 flex items-center gap-4 text-xs font-bold border border-gray-200 hover:border-black transition-colors uppercase tracking-widest font-sans rounded-full text-black"
            >
                Start a Project
            </button>
          </div>
        </div>
      </div>

      {/* Rotating Badge */}
      <div className="absolute bottom-12 right-12 hidden lg:block anim-trigger delay-500">
        <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
                <defs>
                    <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                </defs>
                <text fontSize="11" letterSpacing="2">
                    <textPath href="#circle" className="uppercase font-mono fill-gray-400">
                        • Innovate • Create • Deploy •
                    </textPath>
                </text>
            </svg>
            <ArrowDownRight size={24} className="text-black absolute" />
        </div>
      </div>

      {/* Abstract Background Element (Parallax) */}
      <div 
        ref={parallaxRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.03] mix-blend-difference"
      >
         {/* Noise Texture or Abstract Shape */}
         <div className="absolute top-1/4 right-0 w-[50vw] h-[50vw] bg-gradient-to-bl from-black to-transparent rounded-full blur-[100px]"></div>
         <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-gradient-to-tr from-black to-transparent rounded-full blur-[80px]"></div>
      </div>
    </section>
  );
}
