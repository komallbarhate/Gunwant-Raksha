import React, { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingConfig } from '../config/weddingConfig';
import { usePrefersReducedMotion } from '../styles/motion';

interface OpeningInvitationProps {
  onOpened: () => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({ onOpened }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isGone, setIsGone] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const bottomFlapRef = useRef<HTMLDivElement>(null);
  const leftFlapRef = useRef<HTMLDivElement>(null);
  const rightFlapRef = useRef<HTMLDivElement>(null);
  const sealWrapRef = useRef<HTMLButtonElement>(null);
  const goldRingRef = useRef<SVGSVGElement>(null);
  const sparksRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const sparkAngles = useMemo(() => Array.from({ length: 16 }, (_, i) => i * 22.5), []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (reducedMotion) {
      setIsGone(true);
      onOpened();
      return;
    }

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete: () => {
        setIsGone(true);
      },
    });

    // 1. Golden ring sparkles & sweeps around the wax seal circle
    tl.to(hintRef.current, { opacity: 0, duration: 0.25, ease: 'power2.out' })
      .to(
        sealWrapRef.current,
        { scale: 1.08, duration: 0.35, ease: 'power2.out' },
        '<'
      )
      .fromTo(
        goldRingRef.current,
        { scale: 0.72, opacity: 0, rotate: -60 },
        { scale: 1.28, opacity: 1, rotate: 180, duration: 0.75, ease: 'power2.out' },
        '<'
      )
      .fromTo(
        sparksRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1.45, opacity: 1, duration: 0.65, ease: 'power3.out' },
        '<'
      )
      // 2. Wax seal & golden ring dissolve as envelope flaps open
      .to(
        [sealWrapRef.current, goldRingRef.current, sparksRef.current],
        { scale: 1.35, opacity: 0, duration: 0.4, ease: 'power2.in' },
        '-=0.15'
      )
      .call(onOpened, undefined, '-=0.15')
      .to(
        topFlapRef.current,
        { yPercent: -105, duration: 0.95, ease: 'expo.inOut' },
        '<'
      )
      .to(
        bottomFlapRef.current,
        { yPercent: 105, duration: 0.95, ease: 'expo.inOut' },
        '<'
      )
      .to(
        leftFlapRef.current,
        { xPercent: -105, duration: 0.95, ease: 'expo.inOut' },
        '<'
      )
      .to(
        rightFlapRef.current,
        { xPercent: 105, duration: 0.95, ease: 'expo.inOut' },
        '<'
      )
      .to(
        overlayRef.current,
        { opacity: 0, duration: 0.28, ease: 'power2.out' },
        '-=0.25'
      );
  };

  if (isGone) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Left & Right Envelope Side Panels */}
      <div
        ref={leftFlapRef}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#8B1734] via-[#9E1E3E] to-[#741129] will-change-transform"
        style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
      />
      <div
        ref={rightFlapRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#8B1734] via-[#9E1E3E] to-[#741129] will-change-transform"
        style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}
      />

      {/* Top & Bottom Envelope Flaps */}
      <div
        ref={topFlapRef}
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#A82042] via-[#961A38] to-[#7D132D] shadow-[0_18px_40px_rgba(0,0,0,0.35)] will-change-transform"
        style={{ clipPath: 'polygon(0 0, 100% 0, 50% 92%)' }}
      />
      <div
        ref={bottomFlapRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#7D132D] via-[#961A38] to-[#A82042] shadow-[0_-18px_40px_rgba(0,0,0,0.35)] will-change-transform"
        style={{ clipPath: 'polygon(0 100%, 50% 8%, 100% 100%)' }}
      />

      {/* Subtle embossed floral pattern behind flaps */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 800 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#F5D99B" strokeWidth="1.2" fill="none">
          <circle cx="120" cy="140" r="90" strokeDasharray="3 6" />
          <circle cx="680" cy="160" r="110" strokeDasharray="3 6" />
          <circle cx="140" cy="660" r="100" strokeDasharray="3 6" />
          <circle cx="660" cy="650" r="95" strokeDasharray="3 6" />
        </g>
      </svg>

      {/* Center Wax Seal + Golden Ring Animation */}
      <div className="relative z-20 flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Animated Golden Ring around seal */}
          <svg
            ref={goldRingRef}
            viewBox="0 0 220 220"
            className="pointer-events-none absolute h-52 w-52 opacity-0 will-change-transform sm:h-60 sm:w-60"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sealGoldGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF4CC" />
                <stop offset="45%" stopColor="#E6C275" />
                <stop offset="100%" stopColor="#B88933" />
              </linearGradient>
            </defs>
            <circle
              cx="110"
              cy="110"
              r="96"
              fill="none"
              stroke="url(#sealGoldGrad)"
              strokeWidth="3.5"
              strokeDasharray="18 8 4 8"
            />
            <circle
              cx="110"
              cy="110"
              r="84"
              fill="none"
              stroke="#FFF4CC"
              strokeWidth="1.5"
              opacity="0.85"
            />
          </svg>

          {/* Golden Sparkles Burst */}
          <div
            ref={sparksRef}
            className="pointer-events-none absolute h-56 w-56 opacity-0 will-change-transform sm:h-64 sm:w-64"
            aria-hidden="true"
          >
            {sparkAngles.map((deg, idx) => (
              <span
                key={deg}
                className="absolute left-1/2 top-1/2 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF2C2] shadow-[0_0_10px_#F6D785]"
                style={{
                  transform: `rotate(${deg}deg) translateY(-${idx % 2 === 0 ? 104 : 88}px)`,
                }}
              />
            ))}
          </div>

          {/* Interactive Ivory & Gold Wax Seal */}
          <button
            ref={sealWrapRef}
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label="Open Wedding Invitation"
            className="group relative flex h-36 w-36 cursor-pointer items-center justify-center rounded-full border-4 border-[#E7C986]/80 bg-gradient-to-br from-[#FFFDF9] via-[#F7EFE4] to-[#E6D4BC] shadow-[0_14px_45px_rgba(0,0,0,0.42),inset_0_2px_8px_rgba(255,255,255,0.9)] transition-transform duration-300 hover:scale-105 active:scale-95 will-change-transform sm:h-40 sm:w-40"
          >
            {/* Inner embossed wax rim */}
            <span className="pointer-events-none absolute inset-2.5 rounded-full border border-[#C9A35B]/60 shadow-[inset_0_2px_6px_rgba(154,27,58,0.12)]" />
            <span className="font-serif text-4xl font-semibold tracking-tight text-[#9A1B3A] sm:text-5xl">
              {weddingConfig.couple.monogram}
            </span>
          </button>
        </div>

        <p
          ref={hintRef}
          className="mt-7 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FCEAD0]/90"
        >
          {weddingConfig.opening.tapHint}
        </p>
      </div>
    </div>
  );
};
