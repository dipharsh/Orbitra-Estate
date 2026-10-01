'use client';

import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: "Orbitra built more than just a home for us; they created a peaceful sanctuary where we can truly relax.",
    author: "Adrian Van Anhalt",
    role: "Private Collector, Milan",
  },
  {
    quote: "The design of the house is perfect. The rooms are filled with natural light, and every single detail feels carefully chosen.",
    author: "Elena De Rothschild",
    role: "Residence Owner, Switzerland",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ivory py-24 md:py-48 px-6 md:px-16 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col gap-24 md:gap-36">
        
        {/* Title */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-4">
            08 / CLIENT STATEMENTS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal tracking-wide">
            Living Experiences
          </h2>
        </div>

        {/* Quotes list */}
        <div className="flex flex-col gap-20 md:gap-32">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] as const }}
              className="flex flex-col items-center text-center max-w-4xl mx-auto"
            >
              {/* Quote mark ornament */}
              <span className="font-serif text-6xl text-gold/30 italic select-none">&ldquo;</span>
              
              <blockquote className="font-serif text-2xl md:text-4xl lg:text-5xl font-light text-charcoal italic leading-snug tracking-wide -mt-4 mb-8">
                {t.quote}
              </blockquote>

              <cite className="not-italic flex flex-col items-center gap-1">
                <span className="text-[11px] tracking-[0.25em] uppercase font-sans font-semibold text-charcoal">
                  {t.author}
                </span>
                <span className="text-[9px] tracking-wider text-charcoal/45 uppercase font-medium">
                  {t.role}
                </span>
              </cite>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
