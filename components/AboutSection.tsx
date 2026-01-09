"use client";

import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white border-b border-gray-200 snap-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* Text */}
        <div className="lg:col-span-5 p-16 md:p-32 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-gray-200">
          <span className="text-xs font-mono text-gray-500 block mb-12 border-b border-gray-300 w-fit pb-2 anim-trigger">
            03 — PHILOSOPHY
          </span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-black mb-12 leading-tight anim-trigger delay-100">
            Bridging the gap between complexity and clarity.
          </h2>
          <p className="text-gray-600 text-lg font-sans leading-relaxed mb-16 font-light anim-trigger delay-200">
            At InnovateLabs, we treat every line of code and every frame of
            video as a component of a larger narrative. Whether it's a thesis
            project turned enterprise solution or a global e-commerce platform,
            the goal remains the same: impactful functionality.
          </p>

          <div className="grid grid-cols-2 gap-10 anim-trigger delay-300">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-black">
                Build
              </h4>
              <p className="text-base text-gray-500 font-light">
                Robust architectures
              </p>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-black">
                Scale
              </h4>
              <p className="text-base text-gray-500 font-light">
                Future-proof growth
              </p>
            </div>
          </div>
        </div>

        {/* Visuals */}
        <div className="lg:col-span-7 relative bg-gray-50 overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 mix-blend-multiply hover:scale-105 transition-transform duration-[2s]"
            alt="Office"
          />
          <div className="absolute bottom-12 left-12 bg-white px-5 py-3 border border-gray-200 z-10 anim-trigger">
            <span className="font-mono text-xs text-black">
              Fig. 01 — The Lab
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
