'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const PROJECTS = [
  {
    num: '01',
    name: 'Villa Serena',
    location: 'Lake Como, Italy',
    architect: 'Tadao Ando Architect',
    completion: '2025',
    status: 'Completed',
    desc: 'A concrete monolith nested on the shores of Lake Como. It uses long horizontal glass structures to frame the alpine lake waters.',
    image: '/images/editorial.png',
  },
  {
    num: '02',
    name: 'The Alpine Sanctuary',
    location: 'St. Moritz, Switzerland',
    architect: 'Peter Zumthor',
    completion: 'Est. 2027',
    status: 'Under Construction',
    desc: 'An alpine retreat sculpted from dark quartzite stone and larch wood. The design integrates natural thermal baths fed by mountain springs.',
    image: '/images/collection_penthouse.png',
  },
  {
    num: '03',
    name: 'Atlas Oasis',
    location: 'Marrakesh, Morocco',
    architect: 'Studio KO',
    completion: '2024',
    status: 'Completed',
    desc: 'A dry-climate courtyard estate incorporating rammed earth, local clay plaster, and expansive steel-framed pivot windows.',
    image: '/images/lifestyle_pool.png',
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="bg-stone py-24 md:py-48 px-6 md:px-16 border-b border-border-line">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col items-start mb-20 md:mb-32">
          <span className="text-[9px] tracking-[0.3em] uppercase text-charcoal/50 mb-4">
            07 / PORTFOLIO ARCHIVE
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-charcoal tracking-wide">
            Selected Work
          </h2>
        </div>

        {/* Projects List */}
        <div className="flex flex-col">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
              className="border-t border-charcoal/10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
            >
              {/* Index Number */}
              <div className="lg:col-span-1 font-serif text-xl text-charcoal/30">
                {project.num}
              </div>

              {/* Title & Desc */}
              <div className="lg:col-span-4 flex flex-col items-start pr-4">
                <h3 className="font-serif text-2xl md:text-3xl font-light text-charcoal mb-4 group-hover:text-gold transition-colors duration-300">
                  {project.name}
                </h3>
                <p className="font-sans text-xs md:text-sm text-charcoal/70 font-light leading-relaxed mb-6 max-w-sm">
                  {project.desc}
                </p>
              </div>

              {/* Project Image Frame */}
              <div className="lg:col-span-4 h-[220px] md:h-[280px] w-full relative overflow-hidden bg-charcoal/5">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-[1500ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                {/* Luxury inner gold gallery frame */}
                <div className="absolute inset-4 border border-gold/0 group-hover:border-gold/25 transition-all duration-700 pointer-events-none z-10" />
              </div>

              {/* Metadata Table */}
              <div className="lg:col-span-3 grid grid-cols-2 gap-y-4 text-[10px] tracking-wider uppercase font-sans font-medium text-charcoal/60 lg:pl-12">
                <div>
                  <span className="text-[7.5px] text-charcoal/40 block mb-0.5">Location</span>
                  <span>{project.location}</span>
                </div>
                <div>
                  <span className="text-[7.5px] text-charcoal/40 block mb-0.5">Architect</span>
                  <span>{project.architect}</span>
                </div>
                <div>
                  <span className="text-[7.5px] text-charcoal/40 block mb-0.5">Completed</span>
                  <span>{project.completion}</span>
                </div>
                <div>
                  <span className="text-[7.5px] text-charcoal/40 block mb-0.5">Status</span>
                  <span className={project.status === 'Completed' ? 'text-charcoal' : 'text-gold'}>
                    {project.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Bottom border block */}
          <div className="border-t border-charcoal/10" />
        </div>
      </div>
    </section>
  );
}
