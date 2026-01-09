"use client";

import React, { useEffect } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function AboutPage() {
  const scrollToSection = (id: string) => {
    // Basic fallback for interactions
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
        if (id === 'contact') {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
    }
  };

  useEffect(() => {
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

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <Navigation scrollToSection={scrollToSection} />
      
      <main className="pt-40 md:pt-60 px-8 md:px-16 max-w-[1800px] mx-auto border-x border-gray-200 bg-white relative z-10">
        
        {/* Header */}
        <div className="mb-32 anim-trigger">
            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-8 text-black">
              The Studio
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-light leading-relaxed">
                We are a collective of engineers, designers, and strategists.
                Bridging the gap between human creativity and digital precision.
            </p>
        </div>

        {/* Philosophy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-40 border-t border-gray-200 pt-24">
            <div className="anim-trigger delay-100">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block mb-6">
                    Our Philosophy
                </span>
                <h2 className="text-3xl md:text-5xl font-medium leading-tight mb-8">
                    Design is not just what it looks like. It is how it works.
                </h2>
                <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                    <p>
                        At InnovateLabs, we believe that true innovation lies at the intersection of aesthetic beauty and rigorous engineering. We don't just build websites or apps; we craft digital ecosystems that are scalable, resilient, and intuitive.
                    </p>
                    <p>
                        Our approach is deeply rooted in first-principles thinking. We deconstruct complex problems into their fundamental truths and rebuild them using modern technology and timeless design principles.
                    </p>
                </div>
            </div>
             <div className="relative aspect-square lg:aspect-auto bg-gray-100 overflow-hidden anim-trigger delay-200">
                 <img 
                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop" 
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-80"
                    alt="Office space"
                />
            </div>
        </div>

        {/* Process / Values */}
        <div className="mb-40">
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-gray-200">
                {[
                    { title: "Precision", desc: "Pixel-perfect implementation and clean code standards." },
                    { title: "Strategy", desc: "Data-driven decisions that align with business goals." },
                    { title: "Innovation", desc: "Pushing boundaries with emerging technologies." }
                ].map((item, i) => (
                    <div key={i} className="p-12 border-b border-r border-gray-200 anim-trigger" style={{ transitionDelay: `${i * 100}ms` }}>
                        <h3 className="text-2xl font-medium italic mb-4">{item.title}</h3>
                        <p className="text-gray-500 font-light">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Team (Simple list or grid) */}
        <div className="mb-40 anim-trigger">
             <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-200 pb-8">
                <h2 className="text-4xl font-medium tracking-tight">Leadership</h2>
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest mt-4 md:mt-0">
                    Who we are
                </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                 {/* Placeholder Team Members */}
                 {[1, 2, 3].map((member) => (
                    <div key={member} className="group cursor-pointer">
                        <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden relative">
                            <img 
                                src={`https://images.unsplash.com/photo-${member === 1 ? '1507003211169-0a1dd7228f2d' : member === 2 ? '1500648767791-00dcc994a43e' : '1494790108377-be9c29b29330'}?q=80&w=800&auto=format&fit=crop`}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                alt="Team Member"
                            />
                        </div>
                        <h4 className="text-lg font-medium">Member Name {member}</h4>
                        <p className="text-sm text-gray-500 font-mono uppercase tracking-widest mt-1">Position Title</p>
                    </div>
                 ))}
            </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
