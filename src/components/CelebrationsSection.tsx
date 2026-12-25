import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type EventPaletteKey, weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';

gsap.registerPlugin(ScrollTrigger);

const EventArtwork: React.FC<{ kind: EventPaletteKey }> = ({ kind }) => {
  if (kind === 'mehendi') {
    return (
      <svg viewBox="0 0 180 140" className="h-32 w-40 sm:h-40 sm:w-48" aria-hidden="true">
        {/* Festive Mehendi courtyard arch & cushions */}
        <path
          d="M25 125 V48 C25 24, 58 14, 90 14 C122 14, 155 24, 155 48 V125"
          fill="#FAF4F0"
          stroke="#D4AF63"
          strokeWidth="1.6"
        />
        <ellipse cx="90" cy="118" rx="52" ry="8" fill="#DCE3D6" />
        {/* Bride & friends silhouette */}
        <circle cx="90" cy="64" r="11" fill="#F2C8B8" />
        <path d="M72 114 L82 76 H98 L108 114 Z" fill="#9A1B3A" opacity="0.88" />
        <circle cx="55" cy="76" r="8" fill="#F2C8B8" />
        <path d="M43 114 L49 85 H61 L67 114 Z" fill="#7D8E75" />
        <circle cx="125" cy="76" r="8" fill="#F2C8B8" />
        <path d="M113 114 L119 85 H131 L137 114 Z" fill="#E9B949" />
      </svg>
    );
  }

  if (kind === 'haldi') {
    return (
      <svg viewBox="0 0 180 140" className="h-32 w-40 sm:h-40 sm:w-48" aria-hidden="true">
        {/* Marigold drape & wooden swing/seating */}
        <rect x="34" y="24" width="112" height="92" rx="8" fill="#FFF9E6" stroke="#E9B949" strokeWidth="1.4" />
        <path d="M34 38 Q90 60 146 38" stroke="#E59822" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
        {[46, 68, 90, 112, 134].map((x) => (
          <circle key={x} cx={x} cy={46} r="5.5" fill="#F2B705" stroke="#D97706" strokeWidth="0.8" />
        ))}
        {/* Brass urli & cushions */}
        <rect x="52" y="96" width="76" height="14" rx="4" fill="#D4AF63" opacity="0.45" />
        <rect x="58" y="88" width="18" height="10" rx="3" fill="#9A1B3A" opacity="0.8" />
        <rect x="104" y="88" width="18" height="10" rx="3" fill="#E9B949" />
      </svg>
    );
  }

  if (kind === 'sangeet') {
    return (
      <svg viewBox="0 0 180 140" className="h-32 w-40 sm:h-40 sm:w-48" aria-hidden="true">
        {/* Floral arch + couple dancing */}
        <path
          d="M36 122 V56 C36 28, 62 18, 90 18 C118 18, 144 28, 144 56 V122"
          fill="none"
          stroke="#D4AF63"
          strokeWidth="2.2"
        />
        {[42, 58, 74, 90, 106, 122, 138].map((x, i) => (
          <circle
            key={x}
            cx={x}
            cy={24 + Math.abs(3 - i) * 6}
            r="5"
            fill={i % 2 === 0 ? '#9A1B3A' : '#F2B5C2'}
          />
        ))}
        {/* Couple */}
        <circle cx="75" cy="64" r="9" fill="#F2C8B8" />
        <path d="M58 118 L68 74 H82 L94 118 Z" fill="#D4AF63" opacity="0.85" />
        <circle cx="106" cy="60" r="9" fill="#F2C8B8" />
        <path d="M96 118 L99 71 H114 L118 118 Z" fill="#1F2A44" />
      </svg>
    );
  }

  // Phere — Bride & Groom walking hand-in-hand in crimson & ivory (matching Image 5)
  return (
    <svg viewBox="0 0 180 140" className="h-32 w-40 sm:h-40 sm:w-48" aria-hidden="true">
      {/* Hanging floral strings */}
      <line x1="48" y1="10" x2="48" y2="54" stroke="#E9B949" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="132" y1="10" x2="132" y2="54" stroke="#E9B949" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* Bride in red saree */}
      <circle cx="74" cy="46" r="9" fill="#2A1E22" />
      <path d="M62 116 L68 58 H82 L92 116 Z" fill="#C2183B" />
      <path d="M66 60 L86 96" stroke="#F5D99B" strokeWidth="1.8" />
      {/* Groom in ivory & red stole */}
      <circle cx="106" cy="42" r="9" fill="#2A1E22" />
      <path d="M96 116 L98 54 H114 L116 116 Z" fill="#F4EDE6" stroke="#D4AF63" strokeWidth="1" />
      <path d="M99 56 L116 98" stroke="#C2183B" strokeWidth="5" strokeLinecap="round" />
      {/* Sacred kalash */}
      <circle cx="38" cy="112" r="7" fill="#D4AF63" />
      <circle cx="142" cy="112" r="7" fill="#D4AF63" />
    </svg>
  );
};

export const CelebrationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-event-row]').forEach((row) => {
        gsap.from(row, {
          y: 30,
          opacity: 0,
          duration: MOTION.duration.base,
          ease: MOTION.ease.editorial,
          force3D: true,
          scrollTrigger: {
            trigger: row,
            start: MOTION.scrollStart,
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const garlands = Array.from({ length: 18 }, (_, i) => i);

  return (
    <section
      id="celebrations"
      ref={sectionRef}
      className="relative overflow-hidden bg-white pb-16 pt-2 sm:pb-24"
    >
      {/* Hanging Marigold Garlands matching Reference Image 4 */}
      <div className="pointer-events-none relative mx-auto mb-8 max-w-4xl overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 800 120" className="w-full">
          <path d="M0,10 Q400,115 800,10" fill="none" stroke="#E59822" strokeWidth="2" opacity="0.5" />
          <path d="M0,0 Q200,90 400,35 Q600,90 800,0" fill="none" stroke="#F59E0B" strokeWidth="1.5" opacity="0.45" />
          {garlands.map((idx) => {
            const t = idx / 17;
            const x = t * 800;
            const y = 10 + 4 * 95 * t * (1 - t);
            return (
              <g key={idx}>
                <circle cx={x} cy={y} r="10" fill="#FBBF24" />
                <circle cx={x} cy={y} r="6" fill="#F59E0B" />
                <circle cx={x} cy={y} r="2.5" fill="#D97706" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-serif text-sm italic text-[#6E5D63]">You are invited to our</p>
          <h2 className="mt-1 font-serif text-2xl font-normal uppercase tracking-[0.22em] text-[#2A1E22] sm:text-3xl">
            CELEBRATIONS
          </h2>
          <div className="mx-auto mt-3 h-px w-20 bg-[#D4AF63]/60" />
        </div>

        {/* Alternating Editorial Event Rows matching Reference Images 4 & 5 */}
        <div className="mt-12 space-y-14 sm:mt-16 sm:space-y-16">
          {weddingConfig.events.map((event, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={event.id}
                data-event-row
                className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-8"
              >
                <div
                  className={`flex justify-center sm:col-span-5 ${
                    isReversed ? 'sm:order-2' : 'sm:order-1'
                  }`}
                >
                  <div className="animate-sway">
                    <EventArtwork kind={event.palette} />
                  </div>
                </div>

                <div
                  className={`text-center sm:col-span-7 sm:text-left ${
                    isReversed ? 'sm:order-1 sm:text-right' : 'sm:order-2'
                  }`}
                >
                  <h3 className="font-serif text-2xl font-medium tracking-[0.12em] text-[#9A1B3A] sm:text-3xl">
                    {event.name}
                  </h3>
                  <p className="mt-2 font-serif text-base text-[#2A1E22] sm:text-lg">
                    {event.date}
                  </p>
                  <p className="font-sans text-xs text-[#6E5D63]">{event.time}</p>

                  <div className="mt-3">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A1B3A]">
                      VENUE
                    </p>
                    <p className="mt-0.5 font-serif text-base font-medium text-[#2A1E22]">
                      {event.venue}
                    </p>
                    <p className="font-sans text-xs leading-relaxed text-[#6E5D63]">
                      {event.venueAddress}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
