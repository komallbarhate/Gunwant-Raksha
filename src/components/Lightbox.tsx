import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../config/weddingConfig';

interface LightboxProps {
  items: readonly GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${activeIndex + 1} of ${items.length}: ${item.alt}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF7F2]/95 px-4 py-12 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (delta > 50) onPrev();
        else if (delta < -50) onNext();
        touchStartX.current = null;
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A467]/50 bg-[#FAF7F2] text-[#2F2B26] shadow-sm transition-colors hover:bg-[#5E6B52] hover:text-[#FAF7F2] sm:right-8 sm:top-8"
        aria-label="Close gallery lightbox"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A467]/50 bg-[#FAF7F2]/90 text-[#2F2B26] shadow-sm transition-colors hover:bg-[#5E6B52] hover:text-[#FAF7F2] sm:left-8"
        aria-label="Previous photo"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div
        className="relative flex max-h-[82vh] max-w-4xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-2xl border border-[#C6A467]/45 bg-[#F3EDE2] p-2 shadow-xl">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[70vh] w-auto rounded-xl object-contain"
          />
        </div>
        <div className="mt-4 text-center">
          <p className="font-serif text-lg text-[#2F2B26]">{item.caption}</p>
          <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-[#6B6359]">
            {activeIndex + 1} / {items.length}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A467]/50 bg-[#FAF7F2]/90 text-[#2F2B26] shadow-sm transition-colors hover:bg-[#5E6B52] hover:text-[#FAF7F2] sm:right-8"
        aria-label="Next photo"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
};
