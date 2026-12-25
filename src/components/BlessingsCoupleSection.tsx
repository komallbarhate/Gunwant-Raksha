import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { TornPaperEdge } from './ornaments/TornPaperEdge';

gsap.registerPlugin(ScrollTrigger);

export const BlessingsCoupleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-blessing-fade]', {
        y: 26,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: 0.1,
        ease: MOTION.ease.editorial,
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: MOTION.scrollStart,
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { partnerOne, partnerTwo } = weddingConfig.couple;

  return (
    <section id="couple" ref={sectionRef} className="relative overflow-hidden">
      {/* Crimson Blessings & Family Relations Band (Matches Image 7) */}
      <div className="bg-gradient-to-b from-[#9A1B3A] via-[#8E1734] to-[#9A1B3A] text-white">
        <TornPaperEdge fill="#FFFFFF" flip />

        <div className="mx-auto max-w-2xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <div data-blessing-fade>
            <p className="font-serif text-lg italic text-[#FCEAD0]">
              {weddingConfig.blessings.heading}
            </p>
            <div className="mt-3 space-y-1.5">
              {weddingConfig.blessings.elders.map((elder) => (
                <p
                  key={elder}
                  className="font-serif text-lg font-medium tracking-wide text-white sm:text-xl"
                >
                  {elder}
                </p>
              ))}
            </div>
            <p className="mt-4 font-serif text-base italic text-[#FCEAD0]/90">
              {weddingConfig.blessings.subHeading}
            </p>
            <div className="mx-auto mt-4 h-px w-24 gold-hairline" />
          </div>

          {/* Arched Bride & Groom Relation Cards */}
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:items-stretch sm:justify-center sm:gap-5">
            {/* Bride Card */}
            <div
              data-blessing-fade
              className="w-full max-w-[260px] rounded-t-[8rem] rounded-b-xl border border-[#F5D99B]/45 bg-white/[0.04] px-6 py-9 shadow-[inset_0_0_24px_rgba(255,255,255,0.04)]"
            >
              <span className="font-serif text-3xl text-[#F5D99B]/80">{partnerTwo.initial}</span>
              <p className="mt-2 font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-[#FCEAD0]/80">
                {partnerTwo.roleLabel}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-white">
                {partnerTwo.firstName}
              </h3>
              <div className="mx-auto my-3 h-px w-12 bg-[#F5D99B]/40" />
              <p className="font-serif text-xs italic text-[#FCEAD0]/85">
                {partnerTwo.relationLine}
              </p>
              <p className="mt-1 font-serif text-base font-medium text-white">
                {partnerTwo.parentsLine}
              </p>
            </div>

            <div data-blessing-fade className="flex items-center justify-center">
              <span className="font-script text-3xl text-[#F5D99B]">&amp;</span>
            </div>

            {/* Groom Card */}
            <div
              data-blessing-fade
              className="w-full max-w-[260px] rounded-t-[8rem] rounded-b-xl border border-[#F5D99B]/45 bg-white/[0.04] px-6 py-9 shadow-[inset_0_0_24px_rgba(255,255,255,0.04)]"
            >
              <span className="font-serif text-3xl text-[#F5D99B]/80">{partnerOne.initial}</span>
              <p className="mt-2 font-sans text-[9px] font-medium uppercase tracking-[0.26em] text-[#FCEAD0]/80">
                {partnerOne.roleLabel}
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-white">
                {partnerOne.firstName}
              </h3>
              <div className="mx-auto my-3 h-px w-12 bg-[#F5D99B]/40" />
              <p className="font-serif text-xs italic text-[#FCEAD0]/85">
                {partnerOne.relationLine}
              </p>
              <p className="mt-1 font-serif text-base font-medium text-white">
                {partnerOne.parentsLine}
              </p>
            </div>
          </div>
        </div>

        <TornPaperEdge fill="#FFFFFF" />
      </div>

      {/* Introducing The Bride & Groom White Section (Matches Image 6) */}
      <div className="bg-white px-5 py-16 text-center sm:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div data-blessing-fade>
            <p className="font-serif text-sm italic text-[#6E5D63]">Introducing</p>
            <h2 className="mt-1 font-serif text-2xl font-normal uppercase tracking-[0.18em] text-[#2A1E22] sm:text-3xl">
              THE BRIDE &amp; GROOM
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 items-start gap-4 sm:gap-12">
            {/* Bride Portrait */}
            <div data-blessing-fade className="flex flex-col items-center">
              <div className="w-full max-w-[160px] overflow-hidden rounded-t-full rounded-b-lg border border-[#E6D9D5] bg-[#FAF6F5] p-1.5 shadow-sm sm:max-w-[240px]">
                <img
                  src={partnerTwo.portraitSrc}
                  alt={partnerTwo.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-t-full rounded-b-md object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <p className="mt-4 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-[#9A1B3A] sm:text-[10px]">
                {partnerTwo.roleLabel}
              </p>
              <h3 className="mt-1 font-serif text-xl text-[#2A1E22] sm:text-3xl">
                {partnerTwo.firstName}
              </h3>
              <p className="mt-1.5 max-w-[170px] font-serif text-xs leading-relaxed text-[#6E5D63] sm:max-w-xs sm:text-sm">
                {partnerTwo.bio}
              </p>
            </div>

            {/* Groom Portrait */}
            <div data-blessing-fade className="flex flex-col items-center">
              <div className="w-full max-w-[160px] overflow-hidden rounded-t-full rounded-b-lg border border-[#E6D9D5] bg-[#FAF6F5] p-1.5 shadow-sm sm:max-w-[240px]">
                <img
                  src={partnerOne.portraitSrc}
                  alt={partnerOne.portraitAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-t-full rounded-b-md object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <p className="mt-4 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-[#9A1B3A] sm:text-[10px]">
                {partnerOne.roleLabel}
              </p>
              <h3 className="mt-1 font-serif text-xl text-[#2A1E22] sm:text-3xl">
                {partnerOne.firstName}
              </h3>
              <p className="mt-1.5 max-w-[170px] font-serif text-xs leading-relaxed text-[#6E5D63] sm:max-w-xs sm:text-sm">
                {partnerOne.bio}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
