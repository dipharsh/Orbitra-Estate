'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

const GALLERY_ITEMS = [
  {
    id: '01',
    title: 'The Cliffside Sanctuary',
    location: 'Oahu, Hawaii',
    image: '/images/hero.png',
  },
  {
    id: '02',
    title: 'Aurelia Penthouse',
    location: 'Milan, Italy',
    image: '/images/collection_penthouse.png',
  },
  {
    id: '03',
    title: 'Kaiyo Sanctuary',
    location: 'Okinawa, Japan',
    image: '/images/collection_island.png',
  },
  {
    id: '04',
    title: 'Valley Infinity Pool',
    location: 'Valle de Bravo, Mexico',
    image: '/images/lifestyle_pool.png',
  },
  {
    id: '05',
    title: 'Zen Courtyard Garden',
    location: 'Kyoto, Japan',
    image: '/images/lifestyle_garden.png',
  },
];

export default function InteractiveGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track vertical scroll of this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Map scroll progress to horizontal translation (from 0% to -80% since we have 5 panels)
  // Each panel is roughly 70vw or 80vw, plus margins
  const xTranslate = useTransform(scrollYProgress, [0, 1], ['0%', '-68%']);

  return (
    <div id="gallery" ref={containerRef} className="relative h-[300vh] bg-ivory">
      {/* Sticky view wrapper */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        {/* Section Header */}
        <div className="px-6 md:px-16 mb-12 flex items-baseline justify-between w-full z-10">
          <div className="flex flex-col">
            <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-2">
              06 / GALLERY EXHIBITION
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal tracking-wide">
              Selected Frames
            </h2>
          </div>
          <span className="text-[10px] tracking-[0.2em] text-gold uppercase font-semibold hidden md:inline">
            Scroll Down to Slide &rarr;
          </span>
        </div>

        {/* Horizontal Track container */}
        <div className="relative w-full">
          <motion.div
            style={{ x: xTranslate }}
            className="flex gap-12 px-6 md:px-16 w-max"
          >
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="w-[280px] sm:w-[450px] md:w-[600px] h-[350px] sm:h-[450px] md:h-[550px] shrink-0 relative overflow-hidden group"
                data-cursor-text="DISCOVER"
              >
                {/* Image */}
                <div className="relative w-full h-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-[1500ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-105"
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 450px, 600px"
                  />
                  {/* Subtle dark film overlay */}
                  <div className="absolute inset-0 bg-charcoal/15 transition-colors duration-500 group-hover:bg-charcoal/5" />
                  {/* Luxury inner gold gallery frame */}
                  <div className="absolute inset-6 border border-gold/0 group-hover:border-gold/30 transition-all duration-700 pointer-events-none z-10" />
                </div>

                {/* Content Overlay that slides up on hover */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/95 via-charcoal/40 to-transparent p-10 text-ivory flex flex-col justify-end h-1/2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-10">
                  <span className="text-[8px] tracking-[0.25em] text-gold uppercase mb-2">
                    {item.location}
                  </span>
                  <h3 className="font-serif text-lg sm:text-2xl font-light tracking-wide leading-tight">
                    {item.title}
                  </h3>
                  <div className="w-8 h-[1px] bg-gold/50 mt-4" />
                </div>

                {/* Index marker */}
                <div className="absolute top-6 left-6 text-[10px] tracking-wider text-ivory font-serif opacity-75 z-10">
                  {item.id} / 05
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
