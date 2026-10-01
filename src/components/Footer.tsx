'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-stone text-charcoal pt-24 pb-12 px-6 md:px-16 border-t border-border-line overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-20 border-b border-charcoal/10">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="font-serif text-lg tracking-[0.25em] uppercase font-light mb-6">
              ORBITRA ESTATE
            </span>
            <p className="font-sans text-xs text-charcoal/60 leading-relaxed font-light tracking-wide mb-8 max-w-sm">
              We curate structural coordinates that align with light, time, and earth. Sign up to receive notifications for private collection releases.
            </p>
            {/* Minimalist Newsletter */}
            <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-sm flex items-center relative border-b border-charcoal/30 focus-within:border-gold py-1">
              <input
                type="email"
                placeholder="Exhibition Dossier Email"
                className="w-full bg-transparent outline-none border-none py-2 text-xs font-light tracking-wider placeholder-charcoal/40"
              />
              <button type="submit" className="absolute right-0 text-charcoal/60 hover:text-gold transition-colors duration-300 cursor-pointer">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>

          {/* Spacer for layout */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Locations */}
          <div className="lg:col-span-3 text-[10px] tracking-wider uppercase font-sans font-medium text-charcoal/60">
            <span className="text-[7.5px] text-charcoal/40 block mb-4">Coordinates</span>
            <ul className="flex flex-col gap-3 font-light text-charcoal">
              <li>
                <span className="font-medium">Milan Office:</span> Via della Spiga 12
              </li>
              <li>
                <span className="font-medium">Zurich Office:</span> Bahnhofstrasse 34
              </li>
              <li>
                <span className="font-medium">Tokyo Office:</span> Minato-ku, Aoyama 4-9
              </li>
            </ul>
          </div>

          {/* Menu & Socials */}
          <div className="lg:col-span-3 text-[10px] tracking-wider uppercase font-sans font-medium text-charcoal/60">
            <span className="text-[7.5px] text-charcoal/40 block mb-4">Index</span>
            <div className="grid grid-cols-2 gap-4">
              <ul className="flex flex-col gap-3 text-charcoal font-light">
                <li>
                  <a href="#collection" className="hover:text-gold transition-colors">Collection</a>
                </li>
                <li>
                  <a href="#philosophy" className="hover:text-gold transition-colors">Philosophy</a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-gold transition-colors">Projects</a>
                </li>
              </ul>
              <ul className="flex flex-col gap-3 text-charcoal font-light">
                <li>
                  <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition-colors">Dossier Log</a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[9px] tracking-[0.2em] text-charcoal/50 uppercase font-sans">
          <div>
            Orbitra Estate &copy; 2026. Crafted with restraint.
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-charcoal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-charcoal transition-colors">Terms of Access</a>
            <button onClick={scrollToTop} className="hover:text-gold transition-colors cursor-pointer uppercase">
              Back to Top &uarr;
            </button>
          </div>
        </div>

        {/* Giant Monolith Watermark */}
        <div className="w-full text-center mt-12 select-none pointer-events-none opacity-[0.03]">
          <h2 className="font-serif text-[13vw] uppercase tracking-[0.2em] leading-none text-charcoal">
            ORBITRA
          </h2>
        </div>

      </div>
    </footer>
  );
}
