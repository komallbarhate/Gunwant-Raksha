import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Expand } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { Lightbox } from './Lightbox';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-gallery-card]', {
        y: 28,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: MOTION.stagger.gallery,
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

  const items = weddingConfig.gallery;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7EFE6]/70 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
            Captured Moments
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C1B18] sm:text-5xl">
            Our Gallery
          </h2>
          <p className="mt-3 font-sans text-xs tracking-wider text-[#6B4C43]">
            Tap any frame to view full-screen • Replace placeholders in{' '}
            <code className="rounded bg-[#FDFBF7] px-1.5 py-0.5 text-[#3E5C48]">/public/images/</code>
          </p>
          <OrnamentalDivider className="mx-auto mt-6 w-56" />
        </div>

        {/* Asymmetric Masonry Columns Layout (2 columns on mobile, 3 on desktop) */}
        <div className="mt-10 columns-2 gap-3 space-y-3 sm:mt-14 sm:gap-5 sm:space-y-5 lg:columns-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              data-gallery-card
              onClick={() => setActiveIndex(idx)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#C6A467]/35 bg-[#FAF7F2] p-2 text-left shadow-[0_14px_36px_-20px_rgba(47,43,38,0.18)] transition-all duration-500 hover:-translate-y-1 hover:border-[#7D8E75]"
              aria-label={`Open ${item.caption}`}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                    item.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[10/7]'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#2F2B26]/55 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="font-serif text-base text-[#FAF7F2]">{item.caption}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#2F2B26]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length))
        }
        onNext={() =>
          setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length))
        }
      />
    </section>
  );
};
