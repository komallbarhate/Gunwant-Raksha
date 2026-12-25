import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { MandalaCrest } from './ornaments/MandalaCrest';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());

  if (Number.isNaN(targetMs) || diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    completed: false,
  };
}

const DIAL_RADIUS = 52;
const DIAL_CIRCUMFERENCE = 2 * Math.PI * DIAL_RADIUS;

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
        scale: 0.88,
        y: 24,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: MOTION.stagger.tight,
        ease: MOTION.ease.editorial,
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
    {
      label: 'Days',
      value: String(remaining.days).padStart(2, '0'),
      progress: Math.min(1, remaining.days / 365),
      ringColor: '#9E3428',
    },
    {
      label: 'Hours',
      value: String(remaining.hours).padStart(2, '0'),
      progress: remaining.hours / 24,
      ringColor: '#3E5C48',
    },
    {
      label: 'Minutes',
      value: String(remaining.minutes).padStart(2, '0'),
      progress: remaining.minutes / 60,
      ringColor: '#B8863B',
    },
    {
      label: 'Seconds',
      value: String(remaining.seconds).padStart(2, '0'),
      progress: remaining.seconds / 60,
      ringColor: '#9E3428',
    },
  ];

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAF7F2]/90 px-5 py-20 paper-grain sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-4xl text-center">
        <MandalaCrest className="mx-auto mb-4 h-12 w-12 opacity-85" />
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
          {weddingConfig.dates.countdownLabel}
        </p>
        <p className="mt-3 font-serif text-2xl italic text-[#2C1B18] sm:text-4xl">
          {weddingConfig.dates.countdownLine}
        </p>
        <OrnamentalDivider className="mx-auto my-7 w-52" />

        {/* Unique Orbital Mandala Dials — 4-across single row on mobile & desktop */}
        <div className="relative mx-auto mt-10 max-w-3xl">
          {/* Connecting gold thread */}
          <div
            className="pointer-events-none absolute left-8 right-8 top-1/2 h-px -translate-y-1/2 gold-hairline sm:left-14 sm:right-14"
            aria-hidden="true"
          />

          <div
            className="relative z-10 grid grid-cols-4 place-items-center gap-2 sm:gap-8"
            aria-live="polite"
          >
            {units.map((unit) => {
              const dashOffset = DIAL_CIRCUMFERENCE * (1 - unit.progress);
              return (
                <div
                  key={unit.label}
                  data-countdown-unit
                  className="relative flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full bg-[#FAF7F2] shadow-[0_14px_38px_-18px_rgba(94,107,82,0.25)] sm:h-40 sm:w-40"
                >
                  {/* Orbital Progress SVG */}
                  <svg
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={DIAL_RADIUS + 5}
                      fill="none"
                      stroke="#C6A467"
                      strokeWidth="0.7"
                      strokeDasharray="2 4"
                      opacity="0.55"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke="#EBE2D3"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={DIAL_RADIUS}
                      fill="none"
                      stroke={unit.ringColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={DIAL_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }}
                    />
                  </svg>

                  {/* Inner Ivory Medallion */}
                  <div className="relative z-10 flex h-[54px] w-[54px] flex-col items-center justify-center rounded-full border border-[#C6A467]/30 bg-[#F3EDE2]/70 sm:h-28 sm:w-28">
                    <span className="font-serif text-xl font-normal tabular-nums leading-none text-[#2F2B26] sm:text-4xl">
                      {unit.value}
                    </span>
                    <span className="mt-1 font-sans text-[7px] font-medium uppercase tracking-[0.14em] text-[#5E6B52] sm:mt-1.5 sm:text-[9px] sm:tracking-[0.26em]">
                      {unit.label}
                    </span>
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
