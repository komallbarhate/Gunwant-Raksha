import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { BotanicalCorner } from './ornaments/BotanicalCorner';
import { MandalaCrest } from './ornaments/MandalaCrest';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

export const ClosingFooter: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-footer-reveal]', {
        y: 26,
        opacity: 0,
        duration: MOTION.duration.slow,
        stagger: MOTION.stagger.editorial,
        ease: MOTION.ease.editorial,
        scrollTrigger: {
          trigger: footerRef.current,
          start: MOTION.scrollStart,
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#C6A467]/30 bg-transparent px-5 pb-16 pt-20 text-center paper-grain sm:px-8"
    >
      <BotanicalCorner
        variant="bottom-left"
        className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 opacity-70 animate-sway sm:h-36 sm:w-36"
      />
      <BotanicalCorner
        variant="bottom-right"
        className="pointer-events-none absolute bottom-2 right-2 h-24 w-24 opacity-70 animate-sway-slow sm:h-36 sm:w-36"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div data-footer-reveal>
          <MandalaCrest className="mx-auto mb-5 h-14 w-14" />
        </div>

        <p
          data-footer-reveal
          className="font-serif text-xl italic leading-relaxed text-[#2F2B26] sm:text-2xl"
        >
          {weddingConfig.closing.message}
        </p>

        <div data-footer-reveal>
          <OrnamentalDivider className="mx-auto my-7 w-56" />
        </div>

        <div data-footer-reveal>
          <p className="font-script text-3xl text-[#9F7D43]">{weddingConfig.closing.signOff}</p>
          <h2 className="mt-2 font-serif text-3xl font-normal tracking-wide text-[#2F2B26] sm:text-4xl">
            {weddingConfig.couple.partnerOne.firstName} &amp;{' '}
            {weddingConfig.couple.partnerTwo.firstName}
          </h2>
          <p className="mt-2 font-sans text-xs uppercase tracking-[0.26em] text-[#5E6B52]">
            {weddingConfig.dates.celebrationRange}
          </p>
        </div>
      </div>
    </footer>
  );
};
