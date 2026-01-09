"use client";

import React from "react";

interface NavItem {
  id: string;
  label: string;
}

interface SidebarDotsProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
  navItems: NavItem[];
}

export default function SidebarDots({
  activeSection,
  scrollToSection,
  navItems,
}: SidebarDotsProps) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 hidden lg:flex mix-blend-difference">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollToSection(item.id)}
          className={`group flex items-center gap-4 cursor-pointer transition-all duration-300 ${
            activeSection === item.id
              ? "opacity-100"
              : "opacity-30 hover:opacity-100"
          }`}
        >
          <span
            className={`text-[10px] font-mono transition-transform duration-300 text-white ${
              activeSection === item.id
                ? "translate-x-0"
                : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
            }`}
          >
            {item.label}
          </span>
          <div
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 bg-white ${
              activeSection === item.id ? "scale-150" : "group-hover:scale-125"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
