"use client";

import { useEffect, useState } from "react";
import SidebarDots from "../components/SidebarDots";
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    // Intersection Observer for Animations
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const triggers = document.querySelectorAll(".anim-trigger");
    triggers.forEach((el) => observer.observe(el));

    // Add scroll snap to html for Home page only
    document.documentElement.classList.add("snap-y-mandatory");

    // Intersection Observer for Active Section (Sidebar)
    const sectionObserverOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Trigger when section is in middle
      threshold: 0,
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, sectionObserverOptions);

    const sections = document.querySelectorAll("section");
    sections.forEach((sec) => sectionObserver.observe(sec));

    // Cleanup
    return () => {
      triggers.forEach((el) => observer.unobserve(el));
      sections.forEach((sec) => sectionObserver.unobserve(sec));
      observer.disconnect();
      sectionObserver.disconnect();
      document.documentElement.classList.remove("snap-y-mandatory");
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { id: "hero", label: "01" },
    { id: "services", label: "02" },
    { id: "about", label: "03" },
    { id: "contact", label: "04" },
  ];

  return (
    <div className="max-w-[1800px] mx-auto border-x border-gray-200 min-h-screen bg-white relative overflow-hidden">
      <SidebarDots
        activeSection={activeSection}
        scrollToSection={scrollToSection}
        navItems={navItems}
      />

      <Navigation scrollToSection={scrollToSection} />

      <main className="w-full">
        <HeroSection scrollToSection={scrollToSection} />
        <ServicesSection />
        <AboutSection />
        <Footer />
      </main>
    </div>
  );
}
