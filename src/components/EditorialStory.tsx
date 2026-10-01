'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function EditorialStory() {
  const textRevealVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const imageRevealVariants = {
    hidden: { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', scale: 1.1 },
    visible: {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      scale: 1,
      transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  return (
    <section className="bg-ivory border-b border-border-line overflow-hidden w-full">
      {/* Edge-to-edge Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px] lg:h-[85vh] items-stretch">
        
        {/* Left Column: Text content */}
        <div className="lg:col-span-5 flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-ivory items-start">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
            viewport={{ once: true, margin: '-10%' }}
            className="text-[9px] tracking-[0.3em] uppercase text-charcoal mb-6"
          >
            02 / VISION
          </motion.span>
          
          <motion.h2
            variants={textRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-10%' }}
            className="font-serif text-3xl md:text-4xl lg:text-[44px] font-light text-charcoal leading-tight tracking-wide"
          >
            We do not build structures. <br />
            We sculpt <span className="italic text-gold">living environments</span>.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.7, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-6 font-sans text-sm md:text-base text-warmgrey leading-relaxed font-light max-w-md"
          >
            Every Orbitra residence is a response to its environment. We believe that true luxury lies in a silent dialogue between raw stone, light, and nature.
          </motion.p>

          {/* Design parameters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="mt-10 w-full border-t border-charcoal/10 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <span className="text-[8px] tracking-[0.25em] uppercase text-gold block mb-2 font-semibold">
                01 / Light Alignment
              </span>
              <p className="text-[11px] text-warmgrey leading-relaxed font-light">
                Every glass panel is oriented to coordinate seasonal sunlight and wind flow.
              </p>
            </div>
            <div>
              <span className="text-[8px] tracking-[0.25em] uppercase text-gold block mb-2 font-semibold">
                02 / Material Honesty
              </span>
              <p className="text-[11px] text-warmgrey leading-relaxed font-light">
                Raw structural blocks of stone and oak are left in their natural state.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Full height Background Image */}
        <div className="lg:col-span-7 relative min-h-[450px] lg:h-full w-full overflow-hidden">
          <motion.div
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-15%' }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/images/editorial.png"
              alt="Architectural Concrete Detail"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
          </motion.div>
        </div>

      </div>

      {/* Quote section: Spaced properly below */}
      <div className="max-w-4xl mx-auto text-center py-32 px-6">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as const }}
          className="font-serif text-2xl md:text-4xl lg:text-5xl font-light italic text-gold leading-snug tracking-wide"
        >
          &ldquo;We build beautiful homes that last for generations, designed for those who appreciate quiet luxury.&rdquo;
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut" }}
          className="w-16 h-[1.5px] bg-charcoal/20 mx-auto mt-8 origin-center"
        />
      </div>
    </section>
  );
}
