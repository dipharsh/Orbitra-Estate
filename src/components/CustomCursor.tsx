'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast spring for the core center dot
  const dotSpringConfig = { damping: 40, stiffness: 700, mass: 0.15 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  // Lagging spring for the trailing outer outline ring
  const trailSpringConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const trailX = useSpring(mouseX, trailSpringConfig);
  const trailY = useSpring(mouseY, trailSpringConfig);

  useEffect(() => {
    setMounted(true);
    document.body.classList.add('custom-cursor-active');

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const hoverable = target.closest('[data-cursor-text]') as HTMLElement;
      const isLink = target.closest('a, button, input, select, textarea, [role="button"]') as HTMLElement;

      if (hoverable) {
        setIsHovered(true);
        setHoverText(hoverable.getAttribute('data-cursor-text') || '');
      } else if (isLink) {
        setIsHovered(true);
        setHoverText('');
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!mounted) return null;

  return (
    <>
      {/* Core Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 pointer-events-none z-[9999] rounded-full bg-gold hidden md:block"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          display: isVisible ? 'block' : 'none',
        }}
      />
      {/* Trailing Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full flex items-center justify-center border border-gold/40 hidden md:flex"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          display: isVisible ? 'flex' : 'none',
        }}
        animate={{
          width: isHovered ? (hoverText ? 80 : 44) : 24,
          height: isHovered ? (hoverText ? 80 : 44) : 24,
          backgroundColor: isHovered ? 'rgba(198, 167, 105, 0.06)' : 'rgba(0, 0, 0, 0)',
          borderColor: isHovered ? 'rgba(198, 167, 105, 0.85)' : 'rgba(198, 167, 105, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        {isHovered && hoverText && (
          <span className="text-[8px] tracking-[0.25em] uppercase font-sans font-bold text-gold text-center px-1.5 select-none">
            {hoverText}
          </span>
        )}
      </motion.div>
    </>
  );
}
