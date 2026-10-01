'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const MATERIALS = [
  {
    name: 'Travertine Stone',
    origin: 'Tivoli, Italy',
    finish: 'Sandblasted & Unfilled',
    colorClass: 'bg-[#EAE5DF]',
  },
  {
    name: 'Brushed Gold',
    origin: 'Munich, Germany',
    finish: 'Anodized Champagne',
    colorClass: 'bg-[#C6A769]',
  },
  {
    name: 'Smoked Oak',
    origin: 'Black Forest, Germany',
    finish: 'Wire-Brushed & Oiled',
    colorClass: 'bg-[#3A322C]',
  },
  {
    name: 'Statuario Marble',
    origin: 'Carrara, Italy',
    finish: 'Honed Matte',
    colorClass: 'bg-[#EAEFF2] border border-charcoal/10',
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-stone py-24 md:py-48 px-6 md:px-16 border-t border-b border-border-line">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
        
        {/* Left Column: Big Quote & Description */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-6">
            05 / ARCHITECTURE PHILOSOPHY
          </span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="font-serif text-3xl md:text-5xl font-light text-charcoal leading-tight tracking-wide mb-8"
          >
            We build lasting homes that combine <span className="italic text-gold">natural materials</span> with timeless design.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-sans text-xs md:text-sm text-charcoal leading-relaxed tracking-wider font-light mb-16 max-w-lg"
          >
            Our work is anchored in restraint. We discard temporal trends to focus on primary coordinates: the path of the sun, the gravity of raw materials, and the proportion of open spaces. The result is residences that do not age, but mature.
          </motion.p>

          {/* Material Palette Interactive Grid */}
          <div className="w-full">
            <span className="text-[10px] tracking-[0.25em] uppercase text-charcoal font-semibold block mb-8 border-b border-charcoal/10 pb-4">
              Material Palette & Tactility
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {MATERIALS.map((mat) => (
                <motion.div
                  key={mat.name}
                  whileHover={{ y: -4 }}
                  transition={{ type: "tween", duration: 0.3 }}
                  className="flex items-center gap-4 group"
                >
                  {/* Custom CSS Material Chip */}
                  <div className={`w-12 h-12 rounded-none shrink-0 ${mat.colorClass} transition-transform duration-500 group-hover:scale-105`} />
                  <div className="flex flex-col">
                    <span className="font-serif text-sm text-charcoal font-medium">
                      {mat.name}
                    </span>
                    <span className="text-[9px] tracking-wider text-charcoal/50 uppercase mt-0.5">
                      {mat.origin} / {mat.finish}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Photography Frame */}
        <div className="lg:col-span-6 flex flex-col gap-8 w-full">
          <div className="relative w-full h-[400px] md:h-[600px] bg-charcoal/5 overflow-hidden">
            <Image
              src="/images/editorial.png"
              alt="Detail facade"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex justify-between items-baseline text-[9px] tracking-[0.2em] uppercase text-charcoal/50">
            <span>EXHIBITION DETAIL 05 / FACADE LINES</span>
            <span>SHADOW STUDY AT 16:00</span>
          </div>
        </div>
      </div>
    </section>
  );
}
