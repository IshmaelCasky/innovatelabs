"use client";

import React, { useState, useRef } from "react";
import { Menu, Mail, X, ArrowDown } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

interface NavigationProps {
  scrollToSection?: (id: string) => void;
}

const FlipLink = ({ 
  children, 
  onClick, 
  className = "" 
}: { 
  children: string; 
  onClick?: () => void; 
  className?: string 
}) => {
  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden block ${className} group`}
    >
      <div className="relative transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
        <span className="block leading-[1.1]">{children}</span>
        <span className="block absolute top-full left-0 w-full leading-[1.1]">{children}</span>
      </div>
    </button>
  );
};

export default function Navigation({ scrollToSection }: NavigationProps) {
  const [isExpertiseOpen, setIsExpertiseOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const toggleExpertise = () => setIsExpertiseOpen(!isExpertiseOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const handleNavigation = (id: string) => {
    setIsExpertiseOpen(false);
    setIsMobileMenuOpen(false);
    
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
    <header 
      className="fixed top-0 w-full z-50 transition-all duration-300 font-sans"
      onMouseLeave={() => setIsExpertiseOpen(false)}
    >
      {/* Main Bar */}
      <nav className="relative z-50 text-sm font-medium tracking-tight bg-white/95 w-full border-gray-100 border-b py-3 backdrop-blur-sm">
        <div className="w-full max-w-[85%] md:max-w-[80%] mx-auto grid grid-cols-2 md:grid-cols-[0.85fr_1fr_1.15fr] items-center">
            {/* Left: Brand */}
            <div className="flex justify-start">
            <button
                onClick={() => handleNavigation("hero")}
                className="cursor-pointer text-base font-bold tracking-tighter"
            >
                Innovate Labs
            </button>
            </div>

            {/* Center: Expertise (Desktop only) */}
            <div 
                className="hidden md:flex justify-center"
                onMouseEnter={() => setIsExpertiseOpen(true)}
            >
            <div
                className={`group flex items-center gap-2 cursor-pointer py-2 transition-colors ${
                isExpertiseOpen ? "text-black opacity-100" : "text-gray-600 hover:text-black"
                }`}
            >
                {/* Slide Text for Expertise */}
                <div className="relative overflow-hidden h-[1.1em]">
                    <div className="relative transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                        <span className="block leading-[1.1]">Expertise</span>
                        <span className="block absolute top-full left-0 w-full leading-[1.1]">Expertise</span>
                    </div>
                </div>
                
                <span className={`rounded-full p-1 transition-all duration-300 ${isExpertiseOpen ? "rotate-180 bg-black text-white" : "bg-gray-100 text-black"}`}>
                    <ArrowDown size={14} />
                </span>
            </div>
            </div>

            {/* Right: Nav Links (Desktop) */}
            <div className="hidden md:flex justify-end gap-8 text-gray-600">
            <FlipLink onClick={() => handleNavigation("work")} className="hover:text-black transition-colors">
                Work
            </FlipLink>
            <FlipLink onClick={() => handleNavigation("/about")} className="hover:text-black transition-colors">
                About
            </FlipLink>
            <FlipLink onClick={() => handleNavigation("/contact")} className="hover:text-black transition-colors">
                Contact
            </FlipLink>
            </div>

            {/* Mobile Hamburger (Right aligned on mobile) */}
            <div className="flex md:hidden justify-end">
                <button
                onClick={toggleMobileMenu}
                className="p-1"
                >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </div>
      </nav>

      <div
        className={`absolute top-full left-0 w-full z-40 bg-white/95 border-b border-gray-100 backdrop-blur-sm transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] hidden md:block ${
          isExpertiseOpen ? "translate-y-0" : "-translate-y-full pointer-events-none"
        }`}
      >
        <div className="w-full max-w-[85%] md:max-w-[80%] mx-auto py-20 grid grid-cols-2 md:grid-cols-[0.85fr_1fr_1.15fr]">
             {/* Middle Column for Content */}
             <div className="col-start-2 flex justify-center">
                <div className="flex flex-col items-start gap-1">
                    {[
                        { label: "Web Development", href: "/web-development" },
                        { label: "SMM", href: "service-smm" },
                        { label: "Video Editing", href: "service-video" },
                        { label: "Custom Solutions", href: "/contact" }
                    ].map((item, index) => (
                        <button
                            key={`${item.label}-${isExpertiseOpen}`}
                            onClick={() => handleNavigation(item.href)}
                            style={{ animationDelay: `${(index * 50) + 100}ms`, animationFillMode: 'both' }}
                            className={`text-2xl md:text-3xl font-bold tracking-tight hover:text-gray-500 text-left leading-tight ${
                                isExpertiseOpen 
                                ? "animate-slide-up-enter" 
                                : "animate-slide-up-exit"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 min-h-screen w-full bg-white z-40 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col pt-32 px-8 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex flex-col gap-6 items-start">
             <button
                onClick={() => handleNavigation("work")}
                className="text-4xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                Work
            </button>
            <button
                onClick={() => handleNavigation("/about")}
                className="text-4xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                About
            </button>
            <button
                onClick={() => handleNavigation("/contact")}
                className="text-4xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                Contact
            </button>
            
            <div className="w-full h-px bg-gray-100 my-4"></div>
            
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-2">Expertise</span>
            
            <button
                onClick={() => handleNavigation("/web-development")}
                className="text-3xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                Web Development
            </button>
            <button
                onClick={() => handleNavigation("service-smm")}
                className="text-3xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                SMM
            </button>
             <button
                onClick={() => handleNavigation("service-video")}
                className="text-3xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                Video Editing
            </button>
            <button
                onClick={() => handleNavigation("/contact")}
                className="text-3xl font-light tracking-tighter hover:text-gray-500 transition-colors"
            >
                Custom Solutions
            </button>
        </div>
      </div>

      {/* Backdrop Blur Overlay */}
      <div 
        className={`fixed inset-0 w-full h-screen z-10 bg-black/20 backdrop-blur-sm transition-opacity duration-500 pointer-events-none hidden md:block ${
            isExpertiseOpen ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}
