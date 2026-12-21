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
        clipPath: 'inset(18% 0% 0% 0% round 9999px 9999px 1rem 1rem)',
        scale: 1.06,
        opacity: 0,
        duration: MOTION.duration.slow,
        stagger: 0.18,
        ease: MOTION.ease.reveal,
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
      className="relative overflow-hidden bg-[#F3EDE2]/65 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div data-couple-fade className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#5E6B52]">
            The Couple
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2F2B26] sm:text-5xl">
            Two Souls, One Celebration
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#6B6359] sm:text-xl">
            {introMessage}
          </p>
        </div>

        {/* Aligned Single-Line Two-Portrait Composition */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8">
          {/* Partner One */}
          <div className="flex flex-col items-center text-center md:col-span-5">
            <div className="relative w-full max-w-[290px]">
              <div className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-2xl border border-[#C6A467]/50" />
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

            <div data-couple-fade className="mt-6 space-y-1.5">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#9F7D43]">
                {partnerOne.roleLabel}
              </p>
              <h3 className="font-serif text-3xl font-normal text-[#2F2B26]">
                {partnerOne.fullName}
              </h3>
              <p className="font-sans text-xs text-[#6B6359]">{partnerOne.parentsLine}</p>
            </div>
          </div>

          {/* Center Ornamental Connector */}
          <div
            data-couple-fade
            className="flex flex-col items-center justify-center md:col-span-2 md:pt-36"
          >
            <span className="font-script text-5xl text-[#9F7D43] sm:text-6xl">&amp;</span>
            <OrnamentalDivider className="mt-2 w-32 md:w-28" />
          </div>

          {/* Partner Two */}
          <div className="flex flex-col items-center text-center md:col-span-5">
            <div className="relative w-full max-w-[290px]">
              <div className="pointer-events-none absolute -inset-3 rounded-t-full rounded-b-2xl border border-[#7D8E75]/45" />
              <div
                data-couple-portrait
                className="relative overflow-hidden arch-frame border border-[#C6A467]/40 bg-[#FAF7F2] shadow-[0_18px_45px_-20px_rgba(47,43,38,0.18)]"
              >
                <img
                  src={partnerTwo.portraitSrc}
                  alt={partnerTwo.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div data-couple-fade className="mt-6 space-y-1.5">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#5E6B52]">
                {partnerTwo.roleLabel}
              </p>
              <h3 className="font-serif text-3xl font-normal text-[#2F2B26]">
                {partnerTwo.fullName}
              </h3>
              <p className="font-sans text-xs text-[#6B6359]">{partnerTwo.parentsLine}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
