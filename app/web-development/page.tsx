"use client";

import React, { useEffect, useState } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { ArrowUpRight, X, ArrowLeft, ArrowRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  gallery: string[];
  fullDescription: string;
}

export default function WebDevelopmentPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const scrollToSection = (id: string) => {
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
    if (selectedProject) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'unset';
    }
    return () => {
        document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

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

    // Re-observe anim-trigger elements when selectedProject changes (modal opens/closes)
    // and on initial mount
    const triggers = document.querySelectorAll(".anim-trigger");
    triggers.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedProject]); // Added selectedProject to dependencies


  const projects: Project[] = [
    {
      id: "01",
      title: "GyretecERP",
      category: "Industrial • System Architecture",
      image: "/images/gyretec-1.png",
      gallery: ["/images/gyretec-1.png", "/images/gyretec-2.png", "/images/gyretec-3.png"],
      description: "Molding management thesis implementation. A comprehensive ERP solution designed for manufacturing scalability.",
      fullDescription: "A comprehensive Enterprise Resource Planning (ERP) solution designed specifically for the molding industry. This system integrates inventory management, production scheduling, and real-time machine monitoring to optimize manufacturing scalability and reduce downtime."
    },
    {
      id: "02",
      title: "Technopark Hotel",
      category: "Hospitality • Automated Payroll",
      image: "/images/payroll-1.png",
      gallery: ["/images/payroll-1.png", "/images/payroll-2.png", "/images/payroll3.png"],
      description: "Smart city dashboard and visitor management system. Automated payroll integration.",
      fullDescription: "An all-in-one hospitality management system for Technopark Hotel. Features include a visitor management dashboard for smart city integration and a fully automated payroll system that handles employee hours, benefits, and tax calculations seamlessly."
    },
    {
      id: "03",
      title: "LHQM Center",
      category: "Public Health • Management",
      image: "/images/lhqm-1.png",
      gallery: ["/images/lhqm-1.png", "/images/lhqm-2.png", "/images/lhqm-3.png"],
      description: "Health center management thesis. Patient engagement platform connecting doctors and patients.",
      fullDescription: "A digital transformation initiative for the LHQM Center. This platform bridges the gap between doctors and patients through appointment scheduling, digital health records, and a secure telemedicine interface."
    },
    {
      id: "04",
      title: "STI Smart Nav",
      category: "IoT • Hardware",
      image: "/images/sti-1.png",
      gallery: ["/images/sti-1.png", "/images/sti-2.png", "/images/sti-3.png"],
      description: "Campus guidance & tracking system. Smart navigation using IOT sensors.",
      fullDescription: "An IoT-enabled campus navigation system designed for STI. utilizing a network of hardware sensors and a mobile application to provide real-time indoor navigation and asset tracking for students and faculty."
    },
    {
      id: "05",
      title: "NeoCorpPhil",
      category: "Marketing • Corporate",
      image: "/images/neo-1.png",
      gallery: ["/images/neo-1.png", "/images/neo-2.png", "/images/neo-3.png"],
      description: "Corporate landing page for NeoCorp Philippines. Digital brand identity and presence.",
      fullDescription: "A modern, high-performance corporate website for NeoCorp Philippines. Focused on establishing a strong digital brand identity, the site features interactive elements, fast load times, and a CMS for easy content updates."
    },
    {
      id: "06",
      title: "Metr.Life",
      category: "E-Commerce • Retail",
      image: "/images/metr-1.png",
      gallery: ["/images/metr-1.png", "/images/metr-2.png", "/images/metr-3.png"],
      description: "Retail system architecture. Modern e-commerce solution with integrated inventory management.",
      fullDescription: "A sophisticated e-commerce platform for Metr.Life. This solution integrates a customer-facing storefront with a powerful backend for inventory management, order processing, and sales analytics."
    },
    {
      id: "07",
      title: "T1PMT",
      category: "SaaS • Productivity",
      image: "/images/t1pmt-1.png",
      gallery: ["/images/t1pmt-1.png", "/images/t1pmt-2.png", "/images/t1pmt-3.png", "/images/t1pmt-4.png"],
      description: "Project management ecosystem. Task tracking and team collaboration platform.",
      fullDescription: "A SaaS productivity tool designed for agile teams. T1PMT offers intuitive task tracking, real-time collaboration features, and detailed productivity insights to help teams deliver projects on time."
    },
    {
      id: "08",
      title: "Calculated Trade",
      category: "Fintech • Analytics",
      image: "/images/thecalculatedtrade-1.png",
      gallery: ["/images/thecalculatedtrade-1.png", "/images/thecalculatedtrade-2.png", "/images/thecalculatedtrade-3.png"],
      description: "Financial insights platform. Blog and analytics dashboard for trading strategy.",
      fullDescription: "A fintech analytics dashboard and content platform for traders. It provides real-time market data visualization, trading strategy backtesting tools, and a community blog for sharing financial insights."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <Navigation scrollToSection={scrollToSection} />
      
      {/* Main Listing */}
      <main className="pt-40 md:pt-60 px-8 md:px-16 max-w-[1800px] mx-auto border-x border-gray-200 bg-white relative z-10">
        <div className="mb-32">
            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-8 text-black">Web Development</h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-light leading-relaxed">
                Building robust, scalable, and human-centric digital solutions. 
                From enterprise systems to experimental web experiences.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white mb-40 border-t border-l border-gray-200">
            {projects.map((project, index) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`group relative block border-b border-gray-200 aspect-[3/4] overflow-hidden cursor-pointer ${
                    (index + 1) % 4 === 0 ? '' : 'border-r'
                  }`}
                >
                  <div className="absolute inset-0 bg-gray-50 transition-transform duration-1000 group-hover:scale-105">
                    <img
                      src={project.image}
                      className="w-full h-full object-cover grayscale opacity-80 mix-blend-multiply group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                      alt={project.title}
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/70 mb-2">
                      {project.category.split("•")[0].trim()}
                    </span>
                    <h3 className="text-2xl font-medium text-white italic">
                      {project.title}
                    </h3>
                    <p className="text-sm font-sans text-white/80 mt-3 font-light">
                      {project.description.split(".")[0].trim()}.
                    </p>
                  </div>
                  <div className="absolute top-8 left-8 p-3 bg-white border border-gray-200 z-10">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest block text-black">
                      {project.id}
                    </span>
                  </div>
                </div>
            ))}
        </div>
      </main>

      {/* Sliding Case Study Modal */}
      <div 
        className={`fixed inset-0 z-[60] bg-white transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
            selectedProject ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {selectedProject && (
            <div className="h-full w-full overflow-y-auto no-scrollbar relative">
                {/* Close Button */}
                <button 
                    onClick={() => setSelectedProject(null)}
                    className="fixed top-8 right-8 md:top-12 md:right-16 z-50 w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-colors border border-gray-200"
                >
                    <X size={24} />
                </button>

                {/* Hero / Cover */}
                <div className="h-[60vh] md:h-[70vh] w-full relative">
                    <img 
                        src={selectedProject.image} 
                        className="w-full h-full object-cover grayscale opacity-30" 
                        alt="Cover"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-32 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                        <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-4 anim-trigger delay-100">
                            Case Study {selectedProject.id}
                        </span>
                        <h1 className="text-5xl md:text-8xl font-medium tracking-tight text-white mb-8 anim-trigger delay-200">
                            {selectedProject.title}
                        </h1>
                         <div className="flex flex-wrap gap-4 anim-trigger delay-300">
                            {selectedProject.category.split("•").map((tag) => (
                                <span key={tag} className="px-4 py-2 border border-white/50 rounded-full text-xs uppercase tracking-widest text-white/80">
                                    {tag.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="max-w-[1800px] mx-auto px-8 md:px-32 py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-4 anim-trigger delay-400">
                            <h3 className="text-sm font-bold uppercase tracking-widest mb-8">Project Brief</h3>
                            <p className="text-xl text-gray-600 font-light leading-relaxed">
                                {selectedProject.fullDescription}
                            </p>
                        </div>
                         <div className="lg:col-span-8 space-y-24">
                             {/* Gallery Loop */}
                             {selectedProject.gallery.map((img, i) => (
                                <div key={i} className="space-y-4 anim-trigger" style={{ transitionDelay: `${500 + i * 100}ms` }}>
                                    <div className="bg-gray-50 border border-gray-100 p-8 md:p-16">
                                        <img 
                                            src={img} 
                                            className="w-full h-auto shadow-2xl" 
                                            alt={`${selectedProject.title} screenshot ${i+1}`} 
                                        />
                                    </div>
                                    <p className="text-xs font-mono text-gray-400 text-center uppercase tracking-widest">
                                        Fig. 0{i+1} — Interface Design
                                    </p>
                                </div>
                             ))}
                         </div>
                    </div>
                </div>

                {/* Footer Nav inside Modal */}
                <div className="border-t border-gray-100 py-16 px-8 md:px-32 flex justify-between items-center bg-gray-50 anim-trigger" style={{ transitionDelay: `${500 + selectedProject.gallery.length * 100}ms` }}>
                    <button 
                         onClick={() => {
                            const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
                            const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
                            setSelectedProject(projects[prevIndex]);
                            // Scroll modal to top
                            const modal = document.querySelector('.no-scrollbar');
                            if(modal) modal.scrollTo({ top: 0, behavior: "smooth" });
                         }}
                         className="flex items-center gap-4 text-gray-500 hover:text-black transition-colors"
                    >
                        <ArrowLeft size={20} />
                        <span className="text-xs font-mono uppercase tracking-widest hidden md:inline">Prev Project</span>
                    </button>
                    
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                        {selectedProject.title}
                    </span>

                    <button 
                         onClick={() => {
                            const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
                            const nextIndex = (currentIndex + 1) % projects.length;
                            setSelectedProject(projects[nextIndex]);
                             // Scroll modal to top
                            const modal = document.querySelector('.no-scrollbar');
                            if(modal) modal.scrollTo({ top: 0, behavior: "smooth" });
                         }}
                         className="flex items-center gap-4 text-gray-500 hover:text-black transition-colors"
                    >
                        <span className="text-xs font-mono uppercase tracking-widest hidden md:inline">Next Project</span>
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>
        )}
      </div>

      <Footer />
    </div>
  );
}