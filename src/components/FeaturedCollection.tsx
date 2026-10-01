'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const COLLECTION = [
  {
    id: '01',
    name: 'Aurelia Penthouse',
    location: 'Milan, Italy',
    architect: 'Vincent Van Duysen',
    area: '840 m²',
    desc: 'An exploration of dark oak, natural light, and book-matched Italian marble overlooking the cathedral.',
    image: '/images/collection_penthouse.png',
  },
  {
    id: '02',
    name: 'Kaiyo Sanctuary',
    location: 'Okinawa, Japan',
    architect: 'Kengo Kuma Associates',
    area: '1,200 m²',
    desc: 'Nestled between coastal forest and clear lagoons, blending raw cedar cladding with the sound of tides.',
    image: '/images/collection_island.png',
  },
];

export default function FeaturedCollection() {
  return (
    <section id="collection" className="bg-stone py-24 md:py-36 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-20 md:mb-32">
          <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-4">
            03 / FEATURED COLLECTION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal tracking-wide">
            Cinematic Chapters
          </h2>
        </div>

        {/* Chapters List */}
        <div className="flex flex-col gap-32 md:gap-48">
          {COLLECTION.map((item, idx) => (
            <div
              key={item.id}
              className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Frame */}
              <div
                className="w-full lg:w-3/5 h-[500px] md:h-[650px] relative overflow-hidden group"
                data-cursor-text="VIEW"
              >
                <motion.div
                  initial={{ scale: 1.1, opacity: 0.9 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] as const }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-[1500ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 transition-colors duration-500 group-hover:bg-charcoal/0" />
                  {/* Luxury inner gold gallery frame */}
                  <div className="absolute inset-8 border border-gold/0 group-hover:border-gold/25 transition-all duration-700 pointer-events-none z-10" />
                </motion.div>
              </div>

              {/* Story Details */}
              <div className="w-full lg:w-2/5 flex flex-col items-start">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 0.4, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="font-serif text-2xl md:text-3xl text-charcoal/40 font-light italic mb-4"
                >
                  Chapter {item.id}
                </motion.span>
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-charcoal tracking-wide mb-6"
                >
                  {item.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 0.6, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 1 }}
                  className="font-sans text-xs md:text-sm text-charcoal leading-relaxed tracking-wider font-light mb-8 max-w-md"
                >
                  {item.desc}
                </motion.p>

                {/* Specs Block */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="w-full grid grid-cols-2 gap-y-6 gap-x-4 border-t border-charcoal/10 pt-8"
                >
                  <div>
                    <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">
                      Location
                    </span>
                    <span className="text-[11px] tracking-wider text-charcoal uppercase font-medium">
                      {item.location}
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">
                      Architect
                    </span>
                    <span className="text-[11px] tracking-wider text-charcoal uppercase font-medium">
                      {item.architect}
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">
                      Dimension
                    </span>
                    <span className="text-[11px] tracking-wider text-charcoal uppercase font-medium">
                      {item.area}
                    </span>
                  </div>
                  <div>
                    <span className="text-[8px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">
                      Status
                    </span>
                    <span className="text-[11px] tracking-wider text-gold uppercase font-semibold">
                      Private Residence
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
