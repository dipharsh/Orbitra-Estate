'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToConsultation = () => {
    const element = document.getElementById('consultation');
    if (element) {
      if ((window as any).lenis) {
        (window as any).lenis.scrollTo(element);
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-charcoal">
      {/* Background Image with slow zoom (Ken Burns) */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.75 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.png')" }}
      />

      {/* Deep luxury gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/30" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end items-start px-6 md:px-16 pb-24 max-w-5xl">
        {/* Decorative tiny label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-[9px] tracking-[0.3em] uppercase text-ivory mb-4"
        >
          01 / INTRODUCTION
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[42px] md:text-[76px] lg:text-[90px] font-light text-ivory tracking-wide leading-[1.1] md:leading-[1.05]"
          >
            Architecture <br />
            <span className="italic text-gold">Beyond Expectation.</span>
          </motion.h1>
        </div>

        {/* Subheadline */}
        <div className="overflow-hidden mb-10 max-w-xl">
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans text-[13px] md:text-sm text-stone/80 font-light leading-relaxed tracking-[0.05em]"
          >
            Crafting timeless residences where design, nature and luxury exist in perfect harmony.
          </motion.p>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <button
            onClick={scrollToConsultation}
            className="group relative inline-flex items-center gap-6 bg-gold hover:bg-gold/90 text-charcoal px-8 py-4 text-[9px] tracking-[0.25em] uppercase font-sans font-bold transition-all duration-500 rounded-none cursor-pointer"
          >
            Request Private Consultation
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 right-10 hidden md:flex items-center gap-3 text-[8px] tracking-[0.25em] text-ivory uppercase"
      >
        <span>Scroll down</span>
        <div className="w-12 h-[1px] bg-ivory/20 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold w-1/3"
            animate={{ x: ["-100%", "300%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
