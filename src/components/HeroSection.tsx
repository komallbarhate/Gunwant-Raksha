import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { TornPaperEdge } from './ornaments/TornPaperEdge';

interface HeroSectionProps {
  ready: boolean;
  onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready, onExplore }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ready || reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 26,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: 0.12,
        ease: MOTION.ease.editorial,
        force3D: true,
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#8A1633] via-[#9A1B3A] to-[#8A1633] text-center text-white"
    >
      {/* Subtle lace / floral top border */}
      <div
        className="pointer-events-none h-4 w-full opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12px 0, #FFFFFF 7px, transparent 8px)',
          backgroundSize: '24px 14px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 pb-14 pt-12 sm:pb-20 sm:pt-16">
        <div
          data-hero-reveal
          className="font-serif text-7xl font-semibold tracking-tight gold-foil-text drop-shadow-[0_6px_18px_rgba(0,0,0,0.28)] sm:text-8xl"
        >
          {weddingConfig.couple.monogram}
        </div>

        <p
          data-hero-reveal
          className="mt-5 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-[#F5DFAD] sm:text-xs"
        >
          {weddingConfig.couple.headerEyebrow}
        </p>

        <p
          data-hero-reveal
          className="mt-2 font-serif text-2xl italic leading-snug text-white sm:text-3xl"
        >
          {weddingConfig.couple.tagline}
        </p>

        <div data-hero-reveal className="mt-7">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 rounded-full border border-[#E7C888]/60 bg-white/10 px-5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#FCEAD0] transition-colors hover:bg-white/20"
          >
            <span>Scratch Below To Reveal Date</span>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Torn paper transition into white Scratch Pad section */}
      <TornPaperEdge fill="#FFFFFF" />
    </section>
  );
};
