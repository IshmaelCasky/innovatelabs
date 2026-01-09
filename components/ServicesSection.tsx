"use client";

import React from "react";
import { Code2, Film, Share2 } from "lucide-react";

export default function ServicesSection() {
  return (
    <section id="services" className="bg-white">
      {/* Service 01: Web Development */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gray-200 min-h-screen snap-section">
        {/* Text Content */}
        <div id="service-web" className="p-16 md:p-32 flex flex-col justify-center order-2 lg:order-1 border-t lg:border-t-0 border-gray-200 lg:border-r">
          <div className="anim-trigger">
            <div className="flex items-center gap-4 mb-10">
              <Code2 size={28} strokeWidth={1} className="text-black" />
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Service 01
              </span>
            </div>
            <h3 className="text-4xl md:text-6xl font-medium italic text-black mb-10 tracking-tight">
              Web Development
            </h3>
            <p className="text-xl font-sans text-gray-600 leading-relaxed max-w-lg font-light">
              We engineer custom digital environments. Our development process
              prioritizes clean architecture, scalability, and seamless user
              interaction.
            </p>
          </div>

          <div className="mt-20 space-y-8 anim-trigger delay-100">
            <div className="border-t border-gray-200 pt-8">
              <h4 className="font-sans text-sm font-semibold mb-6 text-black uppercase tracking-widest">
                Capabilities
              </h4>
              <div className="flex flex-wrap gap-3 mb-10">
                {[
                  "Full-Stack",
                  "React / Next.js",
                  "Database Design",
                  "API Integration",
                ].map((cap) => (
                  <span
                    key={cap}
                    className="px-5 py-2 bg-gray-50 border border-gray-100 rounded-full text-xs font-mono text-gray-600"
                  >
                    {cap}
                  </span>
                ))}
              </div>

              <h4 className="font-sans text-sm font-semibold mb-6 text-black uppercase tracking-widest">
                Selected Projects
              </h4>
              <div className="grid grid-cols-2 gap-4">
                 <div className="aspect-video bg-gray-100 relative group overflow-hidden cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500" alt="Gyretec" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-[10px] font-mono uppercase tracking-widest">GyretecERP</span>
                    </div>
                </div>
                 <div className="aspect-video bg-gray-100 relative group overflow-hidden cursor-pointer">
                    <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500" alt="Technopark" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-white text-[10px] font-mono uppercase tracking-widest">Technopark</span>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative order-1 lg:order-2 h-[500px] lg:h-auto overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-[2s] group-hover:scale-105"
            alt="Coding"
          />
          <div className="absolute inset-0 bg-white/10"></div>
        </div>
      </div>

      {/* Service 02: Video Editing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gray-200 min-h-screen bg-black text-white snap-section">
        {/* Visual Content */}
        <div className="relative h-[500px] lg:h-auto overflow-hidden group border-b lg:border-b-0 lg:border-r border-gray-800">
          <img
            src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 transition-transform duration-[2s] group-hover:scale-105"
            alt="Video Editing"
          />
        </div>

        {/* Text Content */}
        <div id="service-video" className="p-16 md:p-32 flex flex-col justify-center">
          <div className="anim-trigger">
            <div className="flex items-center gap-4 mb-10">
              <Film size={28} strokeWidth={1} className="text-gray-400" />
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                Service 02
              </span>
            </div>
            <h3 className="text-4xl md:text-6xl font-medium italic text-white mb-10 tracking-tight">
              Video Editing
            </h3>
            <p className="text-xl font-sans text-gray-400 leading-relaxed max-w-lg font-light">
              Compelling narratives for the digital age. We cut through the
              noise with pacing, rhythm, and visual storytelling.
            </p>
          </div>

          <div className="mt-20 space-y-8 anim-trigger delay-100">
            <div className="border-t border-gray-800 pt-8">
              <h4 className="font-sans text-sm font-semibold mb-6 text-white uppercase tracking-widest">
                Capabilities
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  "Post-Production",
                  "Color Grading",
                  "Motion Graphics",
                  "Sound Design",
                ].map((cap) => (
                  <span
                    key={cap}
                    className="px-5 py-2 bg-gray-900 border border-gray-800 rounded-full text-xs font-mono text-gray-400"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 03: SMM Strategy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gray-200 min-h-screen snap-section">
        {/* Text Content */}
        <div id="service-smm" className="p-16 md:p-32 flex flex-col justify-center order-2 lg:order-1 border-t lg:border-t-0 border-gray-200 lg:border-r">
          <div className="anim-trigger">
            <div className="flex items-center gap-4 mb-10">
              <Share2 size={28} strokeWidth={1} className="text-black" />
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Service 03
              </span>
            </div>
            <h3 className="text-4xl md:text-6xl font-medium italic text-black mb-10 tracking-tight">
              SMM Strategy
            </h3>
            <p className="text-xl font-sans text-gray-600 leading-relaxed max-w-lg font-light">
              Data-driven social growth. We don't just post; we build
              communities. By analyzing metrics and trends, we position your
              brand.
            </p>
          </div>

          <div className="mt-20 space-y-8 anim-trigger delay-100">
            <div className="border-t border-gray-200 pt-8">
              <h4 className="font-sans text-sm font-semibold mb-6 text-black uppercase tracking-widest">
                Capabilities
              </h4>
              <div className="flex flex-wrap gap-3">
                {[
                  "Content Strategy",
                  "Analytics",
                  "Community Mgmt",
                  "Paid Ads",
                ].map((cap) => (
                  <span
                    key={cap}
                    className="px-5 py-2 bg-gray-50 border border-gray-100 rounded-full text-xs font-mono text-gray-600"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative order-1 lg:order-2 h-[500px] lg:h-auto overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-[2s] group-hover:scale-105"
            alt="Analytics"
          />
          <div className="absolute inset-0 bg-white/10"></div>
        </div>
      </div>
    </section>
  );
}
