'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu as MenuIcon, X as XIcon } from 'lucide-react';

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
        // Scrolling down - hide navbar unless mobile menu is open
        if (!isMobileMenuOpen) {
          setIsVisible(false);
        }
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      if ((window as any).lenis) (window as any).lenis.stop();
    } else {
      document.body.style.overflow = '';
      if ((window as any).lenis) (window as any).lenis.start();
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        if ((window as any).lenis) {
          (window as any).lenis.scrollTo(element);
        } else {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300); // Allow mobile menu exit animation to complete
    }
  };

  const navLinks = [
    { name: 'Collection', id: 'collection' },
    { name: 'Philosophy', id: 'philosophy' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Projects', id: 'projects' },
  ];

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className={`fixed top-0 inset-x-0 z-[1000] px-6 md:px-16 py-6 transition-all duration-500 flex items-center justify-between ${
              isScrolled || isMobileMenuOpen
                ? 'bg-ivory/90 backdrop-blur-md border-b border-border-line py-4'
                : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <div
              onClick={() => scrollToSection('hero')}
              className="font-serif text-[17px] tracking-[0.25em] uppercase font-light text-charcoal cursor-pointer select-none z-[1001]"
            >
              ORBITRA ESTATE
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-12 text-[10px] tracking-[0.25em] uppercase font-sans font-medium text-warmgrey">
              {navLinks.map((link) => (
                <span
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="hover:text-charcoal cursor-pointer transition-colors duration-300 relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full" />
                </span>
              ))}
            </div>

            {/* Desktop / Mobile CTA & Hamburger */}
            <div className="flex items-center gap-4 z-[1001]">
              <button
                onClick={() => scrollToSection('consultation')}
                className="hidden sm:inline-block border border-charcoal/20 hover:border-gold hover:text-gold px-5 py-2 text-[9px] tracking-[0.22em] uppercase font-sans font-semibold transition-all duration-500 rounded-none bg-transparent cursor-pointer"
              >
                Consultation
              </button>

              {/* Hamburger Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-charcoal hover:text-gold transition-colors focus:outline-none cursor-pointer"
              >
                {isMobileMenuOpen ? <XIcon size={20} strokeWidth={1.5} /> : <MenuIcon size={20} strokeWidth={1.5} />}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }}
            className="fixed inset-0 z-[999] bg-ivory flex flex-col justify-center px-8 sm:px-16"
          >
            {/* Background design accents */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none select-none flex items-center justify-center">
              <span className="font-serif text-[18vw] uppercase tracking-wider text-charcoal">ORBITRA</span>
            </div>

            <div className="relative z-10 flex flex-col gap-12 w-full max-w-lg border-l border-gold/25 pl-6 sm:pl-10">
              <span className="text-[8px] tracking-[0.3em] uppercase text-charcoal/40">
                Navigation Index
              </span>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                    className="overflow-hidden"
                  >
                    <span
                      onClick={() => scrollToSection(link.id)}
                      className="font-serif text-3xl sm:text-4xl text-charcoal hover:text-gold cursor-pointer transition-colors duration-300 font-light block tracking-wide italic"
                    >
                      {link.name}
                    </span>
                  </motion.div>
                ))}
              </nav>
              <div className="w-24 h-[1px] bg-charcoal/10 my-4" />
              <div className="flex flex-col gap-4">
                <span className="text-[8px] tracking-[0.25em] uppercase text-charcoal/40">
                  Global Inquiries
                </span>
                <span
                  onClick={() => scrollToSection('consultation')}
                  className="font-sans text-[11px] uppercase tracking-[0.2em] font-semibold text-gold cursor-pointer hover:text-charcoal transition-colors duration-300"
                >
                  Request Private Consultation &rarr;
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
