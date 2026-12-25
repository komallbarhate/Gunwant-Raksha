import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingConfig } from '../config/weddingConfig';
import { usePrefersReducedMotion } from '../styles/motion';
import { BotanicalCorner } from './ornaments/BotanicalCorner';
import { MandalaCrest } from './ornaments/MandalaCrest';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

interface OpeningInvitationProps {
  onOpened: () => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({ onOpened }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isGone, setIsGone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const crestRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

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

    // 1. Crest rotates & golden aura blooms on tap
    tl.to(crestRef.current, {
      rotate: 90,
      scale: 1.15,
      duration: 0.48,
      ease: 'power2.out',
    })
      .to(
        glowRef.current,
        {
          scale: 1.5,
          opacity: 0.85,
          duration: 0.5,
          ease: 'power2.out',
        },
        '<'
      )
      // 2. Card lifts and dissolves smoothly
      .to(
        cardRef.current,
        {
          y: -18,
          scale: 0.94,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.inOut',
        },
        '-=0.18'
      )
      // 3. Trigger Hero reveal right as the architectural doors part
      .call(onOpened, undefined, '-=0.12')
      .to(
        [leftDoorRef.current, rightDoorRef.current],
        {
          xPercent: (i) => (i === 0 ? -104 : 104),
          duration: 1.15,
          ease: 'expo.inOut',
        },
        '<'
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out',
        },
        '-=0.25'
      );
  };

  if (isGone) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Double-door architectural panels that part on click */}
      <div
        ref={leftDoorRef}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#C6A467]/45 bg-[#FAF7F2] paper-grain will-change-transform"
      />
      <div
        ref={rightDoorRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#C6A467]/45 bg-[#FAF7F2] paper-grain will-change-transform"
      />

      {/* Luminous gold aura behind card */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute h-80 w-80 rounded-full opacity-40 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(228,207,163,0.65) 0%, rgba(234,213,206,0.25) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Physical invitation card centerpiece */}
      <div
        ref={cardRef}
        className="relative z-10 mx-4 flex w-full max-w-xl flex-col items-center rounded-t-[10rem] rounded-b-2xl border border-[#C6A467]/50 bg-[#FAF7F2]/95 px-6 py-12 text-center shadow-[0_24px_70px_-20px_rgba(94,107,82,0.18)] will-change-transform sm:px-12 sm:py-14"
      >
        {/* Inner hairline frame */}
        <div className="pointer-events-none absolute inset-3 rounded-t-[9.2rem] rounded-b-xl border border-[#7D8E75]/30" />

        {/* Corner botanicals */}
        <BotanicalCorner
          variant="top-left"
          className="pointer-events-none absolute left-2 top-3 h-24 w-24 animate-sway sm:h-28 sm:w-28"
        />
        <BotanicalCorner
          variant="top-right"
          className="pointer-events-none absolute right-2 top-3 h-24 w-24 animate-sway-slow sm:h-28 sm:w-28"
        />
        <BotanicalCorner
          variant="bottom-left"
          className="pointer-events-none absolute bottom-2 left-2 h-20 w-20 opacity-80 sm:h-24 sm:w-24"
        />
        <BotanicalCorner
          variant="bottom-right"
          className="pointer-events-none absolute bottom-2 right-2 h-20 w-20 opacity-80 sm:h-24 sm:w-24"
        />

        <div ref={crestRef} className="will-change-transform">
          <MandalaCrest className="mb-4 h-16 w-16 sm:h-20 sm:w-20" />
        </div>

        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#5E6B52]">
          {weddingConfig.opening.shubhHeader}
        </p>

        <p className="mt-3 font-script text-3xl text-[#9F7D43] sm:text-4xl">
          {weddingConfig.opening.invitationTitle}
        </p>

        <div className="mt-5 space-y-1">
          <h1 className="font-serif text-4xl font-normal tracking-wide text-[#2F2B26] sm:text-5xl">
            {weddingConfig.couple.partnerOne.firstName}
          </h1>
          <span className="block font-script text-3xl text-[#7D8E75] sm:text-4xl">&amp;</span>
          <h1 className="font-serif text-4xl font-normal tracking-wide text-[#2F2B26] sm:text-5xl">
            {weddingConfig.couple.partnerTwo.firstName}
          </h1>
        </div>

        <OrnamentalDivider className="my-6 w-52 sm:w-64" />

        <p className="font-serif text-lg tracking-[0.14em] text-[#5E6B52] uppercase sm:text-xl">
          {weddingConfig.dates.celebrationRange}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="group relative mt-8 inline-flex items-center gap-3 rounded-full border border-[#C6A467] bg-[#F3EDE2] px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#2F2B26] shadow-sm transition-all duration-300 hover:bg-[#5E6B52] hover:border-[#5E6B52] hover:text-[#FAF7F2] active:scale-[0.96]"
        >
          <span className="h-2 w-2 rounded-full bg-[#C6A467] transition-colors group-hover:bg-[#FAF7F2]" />
          {weddingConfig.opening.openButtonLabel}
          <span className="h-2 w-2 rounded-full bg-[#C6A467] transition-colors group-hover:bg-[#FAF7F2]" />
        </button>

        <p className="mt-4 font-sans text-[11px] tracking-widest text-[#6B6359]">
          {weddingConfig.opening.tapHint}
        </p>
      </div>
    </div>
  );
};
