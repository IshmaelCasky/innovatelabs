"use client";

import React, { useState } from "react";
import { Menu, Mail, X } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

interface NavigationProps {
  scrollToSection?: (id: string) => void;
}

export default function Navigation({ scrollToSection }: NavigationProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleServices = () => setIsServicesOpen(!isServicesOpen);

  const handleNavigation = (id: string) => {
    setIsServicesOpen(false);
    
    // If it's a route (starts with /), navigate directly
    if (id.startsWith("/")) {
        router.push(id);
        return;
    }

    // Try to find the element on the current page
    const element = document.getElementById(id);
    if (element) {
        // If element exists on current page, scroll to it
        if (scrollToSection) {
            scrollToSection(id);
        } else {
            element.scrollIntoView({ behavior: "smooth" });
        }
    } else {
        // If element doesn't exist (e.g. we are on subpage and target is on home), navigate to home
        if (pathname !== "/") {
             router.push(`/#${id}`);
        }
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 transition-all duration-300">
      {/* Main Bar */}
      <nav className="relative z-20 text-sm font-medium tracking-tight bg-white/90 w-full border-gray-200 border-b py-8 px-8 md:px-12 backdrop-blur-md flex items-center justify-between">
        {/* Desktop Left Nav */}
        <div className="hidden md:flex gap-12 anim-trigger">
          <button
            onClick={toggleServices}
            className={`transition-colors italic ${
              isServicesOpen ? "text-black font-semibold" : "hover:text-gray-500"
            }`}
          >
            Services
          </button>
          <button
            onClick={() => handleNavigation("/about")}
            className="hover:text-gray-500 transition-colors italic"
          >
            Studio
          </button>
        </div>

        {/* Mobile Hamburger */}{" "}
        <button
          onClick={() => alert("Mobile menu would open here.")}
          className="md:hidden p-1 anim-trigger"
        >
          <Menu size={24} />
        </button>
        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 anim-trigger delay-100">
          <button
            onClick={() => handleNavigation("hero")}
            className="flex items-center gap-2"
          >
            <span className="uppercase cursor-pointer text-xl font-semibold tracking-tighter font-sans">
              INNOVATELABS
            </span>
          </button>
        </div>
        {/* Desktop Right Nav */}
        <div className="hidden md:flex gap-12 anim-trigger delay-200">
          <button
            onClick={() => handleNavigation("/contact")}
            className="hover:text-gray-500 transition-colors italic"
          >
            Contact
          </button>
        </div>
        {/* Mobile User Icon */}
        <a href="#" className="md:hidden p-1 relative anim-trigger">
          <Mail size={24} />
        </a>
      </nav>

      {/* Sticky Subheader */}
      <div
        className={`relative z-10 w-full bg-white border-b border-gray-200 transition-all duration-500 ease-in-out overflow-hidden flex items-center justify-center ${
          isServicesOpen ? "max-h-[80px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex gap-16 py-8">
          <button
            onClick={() => handleNavigation("/web-development")}
            className="text-2xl font-medium tracking-tight hover:text-gray-500 transition-colors"
          >
            Web Development
          </button>
          <button
            onClick={() => handleNavigation("service-video")}
            className="text-2xl font-medium tracking-tight hover:text-gray-500 transition-colors"
          >
            Video Editing
          </button>
          <button
            onClick={() => handleNavigation("service-smm")}
            className="text-2xl font-medium tracking-tight hover:text-gray-500 transition-colors"
          >
            SMM
          </button>
          <button
            onClick={() => handleNavigation("/contact")}
            className="text-2xl font-medium tracking-tight hover:text-gray-500 transition-colors"
          >
            Custom Solutions
          </button>
        </div>
      </div>
      
      {/* Overlay/Click-off area */}
      {isServicesOpen && (
        <div 
            className="fixed inset-0 h-screen w-full z-0 bg-transparent"
            onClick={() => setIsServicesOpen(false)}
        />
      )}
    </header>
  );
}
