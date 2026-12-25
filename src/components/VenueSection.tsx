import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { EventIllustration } from './ornaments/EventIllustration';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

export const VenueSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-venue-reveal]', {
        y: 26,
        opacity: 0,
        duration: MOTION.duration.base,
        stagger: MOTION.stagger.editorial,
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

  const { venue } = weddingConfig;
  const hasDirections = Boolean(venue.directionsUrl.trim());
  const hasEmbed = Boolean(venue.mapEmbedUrl.trim());

  return (
    <section
      id="venue"
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent px-5 py-20 paper-grain sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div data-venue-reveal className="text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
            {venue.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C1B18] sm:text-5xl">
            Where We Gather
          </h2>
          <OrnamentalDivider className="mx-auto mt-6 w-56" />
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 md:grid-cols-12">
          {/* Venue Details */}
          <div
            data-venue-reveal
            className="flex flex-col items-center justify-center rounded-t-[3.5rem] rounded-b-2xl border border-[#B8863B]/45 bg-[#F7EFE6]/75 p-8 text-center md:col-span-5"
          >
            <EventIllustration kind="venue" className="h-28 w-36" />
            <h3 className="mt-4 font-serif text-2xl font-normal text-[#2C1B18] sm:text-3xl">
              {venue.name}
            </h3>
            <p className="mt-3 font-sans text-sm text-[#6B4C43]">{venue.addressLine1}</p>
            <p className="font-sans text-sm text-[#6B4C43]">{venue.addressLine2}</p>
            <p className="mt-4 border-t border-[#B8863B]/25 pt-4 font-sans text-xs leading-relaxed text-[#6B4C43]">
              {venue.arrivalNote}
            </p>

            {hasDirections ? (
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#9E3428] bg-[#9E3428] px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#FDFBF7] transition-colors hover:bg-[#7D261C]"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C6A467]/50 bg-[#FAF7F2] px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#6B6359]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#9F7D43]" aria-hidden="true" />
                <span>Get Directions (Link TBD)</span>
              </span>
            )}
          </div>

          {/* Google Maps Embed or Placeholder */}
          <div
            data-venue-reveal
            className="relative overflow-hidden rounded-2xl border border-[#7D8E75]/40 bg-[#EFF3EC]/70 p-2 md:col-span-7"
          >
            {hasEmbed ? (
              <iframe
                title="Wedding Venue Map"
                src={venue.mapEmbedUrl}
                className="h-80 w-full rounded-xl border-0 md:h-full md:min-h-[360px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="flex h-80 flex-col items-center justify-center rounded-xl border border-dashed border-[#7D8E75]/45 bg-[#FAF7F2]/80 px-6 text-center md:h-full md:min-h-[360px]">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A467]/50 bg-[#F3EDE2]">
                  <MapPin className="h-6 w-6 text-[#5E6B52]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-serif text-2xl text-[#2F2B26]">
                  Google Maps Embed Placeholder
                </p>
                <p className="mt-2 max-w-sm font-sans text-xs leading-relaxed text-[#6B6359]">
                  Once the venue is finalized, paste your Google Maps embed URL into{' '}
                  <code className="rounded bg-[#F3EDE2] px-1.5 py-0.5 text-[#5E6B52]">
                    weddingConfig.venue.mapEmbedUrl
                  </code>{' '}
                  and directions link into{' '}
                  <code className="rounded bg-[#F3EDE2] px-1.5 py-0.5 text-[#5E6B52]">
                    directionsUrl
                  </code>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
