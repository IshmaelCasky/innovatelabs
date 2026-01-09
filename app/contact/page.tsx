"use client";

import React, { useEffect } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";

export default function ContactPage() {
  const scrollToSection = (id: string) => {
    // Fallback if generic nav is used
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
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

      <main className="pt-40 md:pt-60 px-8 md:px-16 max-w-[1800px] mx-auto border-x border-gray-200 bg-white relative z-10 min-h-screen">
        
        {/* Header */}
        <div className="mb-24 anim-trigger">
            <h1 className="text-6xl md:text-8xl font-medium tracking-tighter mb-8 text-black">
              Start a Project
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-light leading-relaxed">
               Interested in working together? Fill out the form below with some info about your project and we will get back to you as soon as we can.
            </p>
        </div>

        {/* Contact Form & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 mb-40 border-t border-gray-200 pt-24">
            
            {/* Form */}
            <div className="anim-trigger delay-100">
                <form className="flex flex-col gap-12">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Name</label>
                        <input type="text" placeholder="What's your name?" className="border-b border-gray-300 py-4 bg-transparent outline-none focus:border-black transition-colors text-lg" />
                    </div>
                     <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Email</label>
                        <input type="email" placeholder="Where can we reach you?" className="border-b border-gray-300 py-4 bg-transparent outline-none focus:border-black transition-colors text-lg" />
                    </div>
                     <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Company (Optional)</label>
                        <input type="text" placeholder="Who do you work for?" className="border-b border-gray-300 py-4 bg-transparent outline-none focus:border-black transition-colors text-lg" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-mono uppercase tracking-widest text-gray-500">Message</label>
                        <textarea placeholder="Tell us about your project..." rows={4} className="border-b border-gray-300 py-4 bg-transparent outline-none focus:border-black transition-colors text-lg resize-none" />
                    </div>

                    <div className="mt-8">
                         <button type="submit" className="bg-black text-white px-12 py-5 text-xs font-bold hover:bg-gray-800 transition-colors uppercase tracking-widest font-sans rounded-full w-full md:w-auto">
                            Send Request
                         </button>
                    </div>
                </form>
            </div>

            {/* Contact Details */}
            <div className="anim-trigger delay-200 space-y-16">
                 <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-6">Contact Details</h3>
                    <a href="mailto:hello@innovatelabs.com" className="text-2xl md:text-3xl block hover:text-gray-500 transition-colors mb-2">hello@innovatelabs.com</a>
                    <a href="tel:+15550000000" className="text-lg text-gray-600 block hover:text-black transition-colors">+1 (555) 000-0000</a>
                </div>

                <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-6">Location</h3>
                    <p className="text-lg text-gray-600 leading-relaxed font-light">
                        123 Innovation Blvd, Suite 400<br/>
                        San Francisco, CA 94103<br/>
                        United States
                    </p>
                </div>
                 
                 <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-6">Socials</h3>
                     <ul className="space-y-2 text-lg text-gray-600 font-light">
                        <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                        <li><a href="#" className="hover:text-black transition-colors">Twitter / X</a></li>
                     </ul>
                 </div>
            </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
