import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

export const CoupleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-couple-fade]', {
        y: 28,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: MOTION.stagger.editorial,
        ease: MOTION.ease.editorial,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: MOTION.scrollStart,
          once: true,
        },
      });

      gsap.from('[data-couple-portrait]', {
        y: 28,
        scale: 0.94,
        opacity: 0,
        duration: MOTION.duration.slow,
        stagger: 0.16,
        ease: MOTION.ease.reveal,
        force3D: true,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: MOTION.scrollStart,
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { partnerOne, partnerTwo, introMessage } = weddingConfig.couple;

  return (
    <section
      id="couple"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7EFE6]/75 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div data-couple-fade className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
            The Couple
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C1B18] sm:text-5xl">
            Two Souls, One Celebration
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#6B4C43] sm:text-xl">
            {introMessage}
          </p>
        </div>

        {/* Aligned Single-Line Two-Portrait Composition (side-by-side on mobile & desktop) */}
        <div className="mt-10 grid grid-cols-11 items-start gap-2 sm:mt-14 sm:grid-cols-12 sm:gap-6 md:gap-8">
          {/* Partner One */}
          <div className="col-span-5 flex flex-col items-center text-center">
            <div className="relative w-full max-w-[165px] sm:max-w-[290px]">
              <div className="pointer-events-none absolute -inset-1.5 rounded-t-full rounded-b-xl border border-[#C6A467]/50 sm:-inset-3 sm:rounded-b-2xl" />
              <div
                data-couple-portrait
                className="relative overflow-hidden arch-frame border border-[#7D8E75]/35 bg-[#FAF7F2] shadow-[0_18px_45px_-20px_rgba(47,43,38,0.18)]"
              >
                <img
                  src={partnerOne.portraitSrc}
                  alt={partnerOne.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div data-couple-fade className="mt-4 space-y-1 sm:mt-6 sm:space-y-1.5">
              <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#9E3428] sm:text-[10px] sm:tracking-[0.26em]">
                {partnerOne.roleLabel}
              </p>
              <h3 className="font-serif text-lg font-normal leading-tight text-[#2C1B18] sm:text-3xl">
                {partnerOne.fullName}
              </h3>
              <p className="font-sans text-[11px] leading-snug text-[#6B4C43] sm:text-xs">
                {partnerOne.parentsLine}
              </p>
            </div>
          </div>

          {/* Center Ornamental Connector */}
          <div
            data-couple-fade
            className="col-span-1 flex flex-col items-center justify-center pt-16 sm:col-span-2 sm:pt-36"
          >
            <span className="font-script text-3xl text-[#9E3428] sm:text-6xl">&amp;</span>
            <OrnamentalDivider className="mt-1 hidden w-24 sm:mt-2 sm:flex md:w-28" />
          </div>

          {/* Partner Two */}
          <div className="col-span-5 flex flex-col items-center text-center">
            <div className="relative w-full max-w-[165px] sm:max-w-[290px]">
              <div className="pointer-events-none absolute -inset-1.5 rounded-t-full rounded-b-xl border border-[#3E5C48]/45 sm:-inset-3 sm:rounded-b-2xl" />
              <div
                data-couple-portrait
                className="relative overflow-hidden arch-frame border border-[#B8863B]/45 bg-[#FDFBF7] shadow-[0_18px_45px_-20px_rgba(44,27,24,0.18)]"
              >
                <img
                  src={partnerTwo.portraitSrc}
                  alt={partnerTwo.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div data-couple-fade className="mt-4 space-y-1 sm:mt-6 sm:space-y-1.5">
              <p className="font-sans text-[9px] font-medium uppercase tracking-[0.2em] text-[#3E5C48] sm:text-[10px] sm:tracking-[0.26em]">
                {partnerTwo.roleLabel}
              </p>
              <h3 className="font-serif text-lg font-normal leading-tight text-[#2C1B18] sm:text-3xl">
                {partnerTwo.fullName}
              </h3>
              <p className="font-sans text-[11px] leading-snug text-[#6B4C43] sm:text-xs">
                {partnerTwo.parentsLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
