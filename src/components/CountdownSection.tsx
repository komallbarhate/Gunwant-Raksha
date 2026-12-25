import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';

gsap.registerPlugin(ScrollTrigger);

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());

  if (Number.isNaN(targetMs) || diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownSection: React.FC = () => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(weddingConfig.dates.countdownTarget)
  );
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(getTimeRemaining(weddingConfig.dates.countdownTarget));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-countdown-unit]', {
        y: 20,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: 0.08,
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

  const units = [
    { label: 'DAYS', value: String(remaining.days).padStart(2, '0') },
    { label: 'HOURS', value: String(remaining.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(remaining.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(remaining.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="bg-white px-5 pb-16 pt-4 text-center sm:px-8 sm:pb-20"
    >
      <div className="mx-auto max-w-xl">
        <p className="font-serif text-sm italic text-[#6E5D63]">
          {weddingConfig.dates.countdownLabel}
        </p>
        <h2 className="mt-1 font-serif text-lg font-medium uppercase tracking-[0.22em] text-[#2A1E22] sm:text-xl">
          {weddingConfig.dates.countdownHeading}
        </h2>

        {/* 4 Clean White Typographic Tiles matching Reference Image 10 */}
        <div
          className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-4"
          aria-live="polite"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              data-countdown-unit
              className="rounded-xl border border-[#EDE3E0] bg-white px-2 py-4 shadow-[0_10px_28px_-14px_rgba(154,27,58,0.18)] sm:py-5"
            >
              <span className="block font-serif text-2xl font-normal tabular-nums text-[#9A1B3A] sm:text-4xl">
                {unit.value}
              </span>
              <span className="mt-1.5 block font-sans text-[8px] font-medium uppercase tracking-[0.18em] text-[#6E5D63] sm:text-[10px]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
