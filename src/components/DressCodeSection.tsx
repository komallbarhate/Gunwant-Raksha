import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type EventPaletteKey, weddingConfig } from '../config/weddingConfig';
import { TornPaperEdge } from './ornaments/TornPaperEdge';

const RackIllustration: React.FC<{ palette: EventPaletteKey; active: boolean }> = ({
  palette,
  active,
}) => {
  const colors: Record<EventPaletteKey, { dress: string; suit: string; accent: string }> = {
    mehendi: { dress: '#F4DFDA', suit: '#DCE3D6', accent: '#7D8E75' },
    haldi: { dress: '#F7D060', suit: '#FFF6D6', accent: '#E59822' },
    sangeet: { dress: '#1F2A44', suit: '#2C3A57', accent: '#D4AF63' },
    ceremony: { dress: '#D61F4D', suit: '#B81D43', accent: '#F5D99B' },
  };
  const c = colors[palette];

  return (
    <svg
      viewBox="0 0 220 220"
      className={`h-52 w-48 transition-transform duration-500 sm:h-64 sm:w-60 ${
        active ? 'scale-100 opacity-100' : 'scale-90 opacity-45'
      }`}
      aria-hidden="true"
    >
      {/* Arched Gold Garment Rack */}
      <path
        d="M32 204 V54 C32 26, 66 16, 110 16 C154 16, 188 26, 188 54 V204"
        fill="none"
        stroke="#E6C275"
        strokeWidth="3"
      />
      <rect x="24" y="200" width="172" height="7" rx="3.5" fill="#D4AF63" />
      <line x1="48" y1="38" x2="172" y2="38" stroke="#E6C275" strokeWidth="2.2" />

      {/* Hanger 1 - Lehenga / Saree */}
      <path d="M74 38 L62 50 H86 Z" fill="none" stroke="#E6C275" strokeWidth="1.5" />
      <path d="M62 50 L54 78 H94 L86 50 Z" fill={c.dress} />
      <path d="M54 82 L40 188 H106 L92 82 Z" fill={c.dress} />
      <path d="M56 176 H90" stroke={c.accent} strokeWidth="2.5" />
      <path d="M78 52 L100 130" stroke={c.accent} strokeWidth="2.2" opacity="0.85" />

      {/* Hanger 2 - Sherwani / Kurta */}
      <path d="M144 38 L130 50 H158 Z" fill="none" stroke="#E6C275" strokeWidth="1.5" />
      <path d="M126 52 H162 L166 138 H122 Z" fill={c.suit} />
      <line x1="144" y1="52" x2="144" y2="138" stroke={c.accent} strokeWidth="1.4" />
      <rect x="132" y="138" width="10" height="48" fill="#FAF6F5" />
      <rect x="146" y="138" width="10" height="48" fill="#FAF6F5" />
    </svg>
  );
};

export const DressCodeSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const items = weddingConfig.dressCodes;
  const active = items[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="dress-code"
      className="relative overflow-hidden bg-gradient-to-b from-[#9A1B3A] via-[#8E1734] to-[#9A1B3A] text-center text-white"
    >
      <TornPaperEdge fill="#FFFFFF" flip />

      <div
        className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20"
        onTouchStart={(e) => {
          touchStartX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (delta > 45) prev();
          else if (delta < -45) next();
          touchStartX.current = null;
        }}
      >
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FCEAD0]/85">
          WHAT TO WEAR
        </p>
        <h2 className="mt-2 font-serif text-3xl font-normal text-white sm:text-4xl">
          Dress Code
        </h2>
        <div className="mx-auto my-3 h-px w-16 bg-[#F5D99B]/50" />

        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5D99B]">
          {active.eventName}
        </p>

        {/* Interactive Outfit Rack Carousel matching Reference Images 1 & 2 */}
        <div className="relative mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous event dress code"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5D99B]/40 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center justify-center">
            <RackIllustration palette={active.palette} active />
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next event dress code"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F5D99B]/40 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 font-serif text-xl italic text-white">{active.attireTitle}</p>
        <p className="mt-1 font-sans text-xs text-[#FCEAD0]/80">{active.note}</p>

        {/* Swatch Circles */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          {active.swatches.map((hex) => (
            <span
              key={hex}
              className="h-5 w-5 rounded-full border border-white/60 shadow-sm"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${item.eventName} dress code`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-6 bg-[#F5D99B]' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>

        <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.26em] text-[#FCEAD0]/70">
          SWIPE OR TAP ARROWS TO EXPLORE
        </p>
      </div>

      <TornPaperEdge fill="#FFFFFF" />
    </section>
  );
};
