import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { MandalaCrest } from './ornaments/MandalaCrest';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

export const OurStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-story-stem]', {
        scaleY: 0,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 75%',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('[data-story-item]').forEach((item, index) => {
        gsap.from(item, {
          y: 36,
          x: index % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: MOTION.duration.slow,
          ease: MOTION.ease.editorial,
          scrollTrigger: {
            trigger: item,
            start: MOTION.scrollStart,
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="our-story"
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent px-5 py-20 paper-grain sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
            {weddingConfig.story.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C1B18] sm:text-5xl">
            {weddingConfig.story.heading}
          </h2>
          <OrnamentalDivider className="mx-auto mt-6 w-56" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-16">
          {/* Center vertical hairline on desktop, left hairline on mobile */}
          <div
            data-story-stem
            className="absolute bottom-4 left-4 top-4 w-px bg-gradient-to-b from-transparent via-[#C6A467]/60 to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12 md:space-y-16">
            {weddingConfig.story.milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={milestone.id}
                  data-story-item
                  className="relative grid grid-cols-1 items-center gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Timeline Crest Node */}
                  <div
                    className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A467]/70 bg-[#FAF7F2] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <MandalaCrest className="h-6 w-6" />
                  </div>

                  {/* Editorial Content Column */}
                  <div
                    className={`rounded-2xl border border-[#B8863B]/35 bg-[#F7EFE6]/75 p-6 sm:p-8 ${
                      isEven ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#9E3428]">
                      Chapter 0{index + 1}
                      {milestone.date ? ` • ${milestone.date}` : ''}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-[#2C1B18] sm:text-3xl">
                      {milestone.heading}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B4C43]">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
