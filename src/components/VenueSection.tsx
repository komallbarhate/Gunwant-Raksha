import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';

gsap.registerPlugin(ScrollTrigger);

export const VenueSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-venue-reveal]', {
        y: 24,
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

  const { venue } = weddingConfig;

  return (
    <section
      id="venue"
      ref={sectionRef}
      className="bg-white px-5 pb-20 pt-8 text-center sm:px-8 sm:pb-24"
    >
      <div className="mx-auto max-w-xl">
        <div data-venue-reveal>
          <p className="font-serif text-sm italic text-[#6E5D63]">{venue.eyebrow}</p>
          <h2 className="mt-1 font-serif text-2xl font-normal uppercase tracking-[0.2em] text-[#2A1E22] sm:text-3xl">
            {venue.heading}
          </h2>
        </div>

        {/* Framed Map matching Reference Image 3 */}
        <div
          data-venue-reveal
          className="mt-7 overflow-hidden rounded-2xl border border-[#E6D9D5] bg-[#FAF6F5] p-2 shadow-[0_16px_42px_-20px_rgba(154,27,58,0.22)]"
        >
          <iframe
            title="Hotel Crazy Home Jalgaon Map"
            src={venue.mapEmbedUrl}
            className="h-64 w-full rounded-xl border-0 sm:h-72"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div data-venue-reveal className="mt-6">
          <h3 className="font-serif text-2xl font-medium text-[#2A1E22]">{venue.name}</h3>
          <p className="mt-1 font-serif text-sm italic text-[#6E5D63]">{venue.addressLine1}</p>
          <p className="font-serif text-sm italic text-[#6E5D63]">{venue.addressLine2}</p>

          <a
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF63] bg-white px-6 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#9A1B3A] shadow-sm transition-colors hover:bg-[#9A1B3A] hover:border-[#9A1B3A] hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GET DIRECTIONS</span>
          </a>

          <p className="mx-auto mt-5 max-w-md font-sans text-[11px] leading-relaxed text-[#6E5D63]">
            {venue.mehendiNote}
          </p>
        </div>
      </div>
    </section>
  );
};
