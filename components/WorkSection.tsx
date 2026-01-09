"use client";

import React from "react";

export default function WorkSection() {
  return (
    <section id="work" className="border-b border-gray-200 snap-section">
      {/* Header */}
      <div className="p-12 md:p-32 border-b border-gray-200 flex flex-col md:flex-row justify-between items-end bg-white">
        <div className="anim-trigger">
          <span className="text-xs font-mono text-gray-500 block mb-8 border-b border-gray-300 w-fit pb-2">
            02 — SELECTED WORK
          </span>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-black">
            Case Studies
          </h2>
        </div>
        <div className="mt-10 md:mt-0 anim-trigger delay-100">
          <p className="text-sm text-gray-500 max-w-xs text-right italic font-light">
            A collection of technical solutions and design systems built for
            scale.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white">
        {/* Project 1: GyretecERP */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger"
        >
          <div className="absolute inset-0 bg-gray-50 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="GyretecERP"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Industrial
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              GyretecERP
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Molding management thesis implementation.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Gyretec
            </span>
          </div>
        </a>

        {/* Project 2: Technopark Hotel */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger delay-100"
        >
          <div className="absolute inset-0 bg-gray-100 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="Technopark"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Hospitality
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              Technopark Hotel
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Automated payroll systems.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Payroll
            </span>
          </div>
        </a>

        {/* Project 3: LHQM */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger delay-200"
        >
          <div className="absolute inset-0 bg-gray-50 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="LHQM"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Public Health
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              LHQM Center
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Health center management thesis.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Health
            </span>
          </div>
        </a>

        {/* Project 4: STI Smart Navigation */}
        <a
          href="#"
          className="group relative block border-b border-gray-200 lg:border-r-0 md:border-r aspect-[3/4] overflow-hidden anim-trigger delay-300"
        >
          <div className="absolute inset-0 bg-gray-100 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1526666923127-b2970f64b422?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="STI"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              IoT / Hardware
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              Smart Navigation
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Campus guidance & tracking.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Nav
            </span>
          </div>
        </a>

        {/* Project 5: NeoCorpPhil */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger"
        >
          <div className="absolute inset-0 bg-gray-50 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="NeoCorp"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Marketing
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              NeoCorpPhil
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Corporate landing page.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Web
            </span>
          </div>
        </a>

        {/* Project 6: Metr.Life */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger delay-100"
        >
          <div className="absolute inset-0 bg-gray-100 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="Metr.Life"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              E-Commerce
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              Metr.Life
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Retail system architecture.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Shop
            </span>
          </div>
        </a>

        {/* Project 7: T1PMT */}
        <a
          href="#"
          className="group relative block border-r border-b border-gray-200 aspect-[3/4] overflow-hidden anim-trigger delay-200"
        >
          <div className="absolute inset-0 bg-gray-50 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="T1PMT"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              SaaS
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              T1PMT
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Project management ecosystem.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              App
            </span>
          </div>
        </a>

        {/* Project 8: TheCalculatedTrade */}
        <a
          href="#"
          className="group relative block border-b border-gray-200 lg:border-r-0 md:border-r aspect-[3/4] overflow-hidden anim-trigger delay-300"
        >
          <div className="absolute inset-0 bg-gray-100 transition-transform duration-1000 group-hover:scale-105">
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg"
              className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              alt="Trade"
            />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
              Fintech / Blog
            </span>
            <h3 className="text-2xl font-medium text-white italic">
              Calculated Trade
            </h3>
            <p className="text-sm font-sans text-white/80 mt-3 font-light">
              Financial insights platform.
            </p>
          </div>
          <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
            <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
              Blog
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
