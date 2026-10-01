'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Lifestyle() {
  return (
    <section className="bg-ivory py-24 md:py-48 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-start mb-20 md:mb-32">
          <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-4">
            04 / LIFESTYLE PHILOSOPHY
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal tracking-wide max-w-2xl leading-tight">
            A Connection <span className="italic text-gold">To The Elements</span>
          </h2>
        </div>

        {/* Asymmetrical composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Column Left: Garden image + text */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:mt-24">
            <div
              className="w-full h-[350px] md:h-[500px] relative overflow-hidden"
              data-cursor-text="QUIET"
            >
              <motion.div
                initial={{ y: 30, opacity: 0.8 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
                className="relative w-full h-full"
              >
                <Image
                  src="/images/lifestyle_garden.png"
                  alt="Minimal Japanese Courtyard"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </motion.div>
            </div>
            <div>
              <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/45 block mb-2">
                04.1 / Raw Sanctuary
              </span>
              <p className="font-serif text-lg text-charcoal font-light leading-relaxed max-w-sm italic">
                &ldquo;We design our homes to blend perfectly with nature, making the landscape a part of the house.&rdquo;
              </p>
            </div>
          </div>

          {/* Column Right: Pool image (Oversized) + text */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div
              className="w-full h-[450px] md:h-[650px] relative overflow-hidden"
              data-cursor-text="HORIZON"
            >
              <motion.div
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] as const }}
                className="relative w-full h-full"
              >
                <Image
                  src="/images/lifestyle_pool.png"
                  alt="Minimalist Infinity Pool"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </motion.div>
            </div>
            <div className="max-w-md self-end lg:pr-12">
              <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/45 block mb-3">
                04.2 / Endless Horizons
              </span>
              <p className="font-sans text-xs md:text-sm text-charcoal/75 leading-relaxed tracking-wider font-light">
                Water interfaces with sky. Glass borders vanish. Our outdoor spaces are detailed to remove all division between interior comfort and natural landscape.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
