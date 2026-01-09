"use client";

import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <section
      id="contact"
      className="bg-black text-white pt-48 pb-24 border-t border-gray-800 snap-section"
    >
      <div className="w-full text-center text-[10px] uppercase tracking-[0.3em] text-gray-500/50 mb-32 font-sans select-none anim-trigger">
        Innovate. Create. Deploy.
      </div>

      <div className="px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-16 mb-32 border-b border-gray-800 pb-24">
        {/* Brand */}
        <div className="md:col-span-4 pr-0 md:pr-12 anim-trigger">
          <a href="#" className="flex items-center gap-2 mb-10">
            <span className="text-2xl tracking-tight font-semibold uppercase font-sans text-white">
              INNOVATELABS
            </span>
          </a>
          <p className="leading-relaxed text-gray-500 max-w-sm mb-12 text-sm font-light">
            Digital agency specializing in web development, video production,
            and strategic growth.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-12 h-12 border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors rounded-full"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="w-12 h-12 border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors rounded-full"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="w-12 h-12 border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-colors rounded-full"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="col-span-1 md:col-span-2 anim-trigger delay-100">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-10 font-sans">
            Sitemap
          </h4>
          <ul className="space-y-6 text-sm text-gray-400 font-light">
            <li>
              <a href="#work" className="hover:text-white transition-colors">
                Selected Work
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                Philosophy
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="md:col-span-4 anim-trigger delay-200">
          <h4 className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-10 font-sans">
            Stay Updated
          </h4>
          <form className="flex w-full border-b border-gray-800 pb-4">
            <input
              type="email"
              placeholder="hello@innovatelabs.com"
              className="bg-transparent w-full outline-none text-white placeholder-gray-600 font-sans text-sm"
            />
            <button className="text-white hover:text-gray-400 uppercase text-xs font-semibold tracking-widest font-sans">
              Connect
            </button>
          </form>
        </div>
      </div>

      <div className="px-8 md:px-24 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-sans tracking-wide">
        <span className="mb-4 md:mb-0">
          © 2025 InnovateLabs. All rights reserved.
        </span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">
            Privacy
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
        </div>
      </div>
    </section>
  );
}
