import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { BotanicalCorner } from './ornaments/BotanicalCorner';
import { JharokhaArch } from './ornaments/JharokhaArch';
import { MandalaCrest } from './ornaments/MandalaCrest';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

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
        y: 30,
        opacity: 0,
        duration: MOTION.duration.slow,
        stagger: MOTION.stagger.editorial,
        ease: MOTION.ease.editorial,
        clearProps: 'transform',
      });

      gsap.to('[data-hero-parallax]', {
        y: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-transparent px-4 pb-16 pt-24 paper-grain sm:px-8"
    >
      {/* Subtle botanical corners */}
      <BotanicalCorner
        variant="top-left"
        className="pointer-events-none absolute -left-2 top-10 h-32 w-32 opacity-75 animate-sway sm:left-4 sm:h-44 sm:w-44"
      />
      <BotanicalCorner
        variant="top-right"
        className="pointer-events-none absolute -right-2 top-10 h-32 w-32 opacity-75 animate-sway-slow sm:right-4 sm:h-44 sm:w-44"
      />

      {/* Editorial Jharokha Arch Backdrop */}
      <div
        data-hero-parallax
        className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-16 text-center sm:px-14 sm:py-20"
      >
        <JharokhaArch className="pointer-events-none absolute inset-0 h-full w-full" />

        <div data-hero-reveal className="relative z-10">
          <MandalaCrest className="mx-auto mb-5 h-16 w-16 sm:h-20 sm:w-20" />
        </div>

        <p
          data-hero-reveal
          className="relative z-10 max-w-[220px] font-sans text-[10px] font-medium uppercase leading-relaxed tracking-[0.2em] text-[#5E6B52] sm:max-w-none sm:text-xs sm:tracking-[0.3em]"
        >
          {weddingConfig.opening.shubhHeader}
        </p>

        <div data-hero-reveal className="relative z-10 mt-6 space-y-2">
          <h1 className="font-serif text-[2.6rem] font-normal leading-[1.08] tracking-wide text-[#2F2B26] sm:text-6xl md:text-7xl">
            {weddingConfig.couple.partnerOne.firstName}
          </h1>
          <span className="block font-script text-4xl text-[#9F7D43] sm:text-5xl">and</span>
          <h1 className="font-serif text-[2.6rem] font-normal leading-[1.08] tracking-wide text-[#2F2B26] sm:text-6xl md:text-7xl">
            {weddingConfig.couple.partnerTwo.firstName}
          </h1>
        </div>

        <div data-hero-reveal className="relative z-10 w-full">
          <OrnamentalDivider className="my-7 w-56 sm:w-72" />
        </div>

        <p
          data-hero-reveal
          className="relative z-10 font-display text-xl tracking-[0.16em] text-[#5E6B52] uppercase sm:text-2xl"
        >
          {weddingConfig.dates.celebrationRange}
        </p>

        <p
          data-hero-reveal
          className="relative z-10 mt-4 max-w-md font-serif text-lg italic leading-relaxed text-[#6B6359] sm:text-xl"
        >
          {weddingConfig.couple.tagline}
        </p>

        <div data-hero-reveal className="relative z-10 mt-9">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 rounded-full border border-[#7D8E75]/50 bg-[#F3EDE2]/90 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#5E6B52] transition-all duration-300 hover:border-[#5E6B52] hover:bg-[#5E6B52] hover:text-[#FAF7F2]"
          >
            <span>Explore the Celebration</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
