import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { type EventPaletteKey, weddingConfig } from '../config/weddingConfig';
import { MOTION, usePrefersReducedMotion } from '../styles/motion';
import { EventIllustration } from './ornaments/EventIllustration';
import { OrnamentalDivider } from './ornaments/OrnamentalDivider';

gsap.registerPlugin(ScrollTrigger);

const PALETTE_STYLES: Record<
  EventPaletteKey,
  {
    surface: string;
    border: string;
    badge: string;
    accentText: string;
    frameRadius: string;
  }
> = {
  haldi: {
    surface: 'bg-[#FFF7E2]/90',
    border: 'border-[#D99B26]/55',
    badge: 'bg-[#FDE8B4] text-[#8A4F0B]',
    accentText: 'text-[#A66110]',
    frameRadius: 'rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl',
  },
  mehendi: {
    surface: 'bg-[#EEF4EE]/92',
    border: 'border-[#3E5C48]/45',
    badge: 'bg-[#D7E6D9] text-[#2B4433]',
    accentText: 'text-[#3E5C48]',
    frameRadius: 'rounded-tr-[3.5rem] rounded-bl-[3.5rem] rounded-tl-2xl rounded-br-2xl',
  },
  sangeet: {
    surface: 'bg-[#FBEEEA]/92',
    border: 'border-[#B85D52]/50',
    badge: 'bg-[#F5D6CE] text-[#7D2B22]',
    accentText: 'text-[#9E3428]',
    frameRadius: 'rounded-t-[3.5rem] rounded-b-2xl',
  },
  ceremony: {
    surface: 'bg-[#FDFBF7]/96',
    border: 'border-[#B8863B]/60',
    badge: 'bg-[#F5E7CE] text-[#7A541C]',
    accentText: 'text-[#9E3428]',
    frameRadius: 'rounded-t-[4rem] rounded-b-2xl',
  },
};

export const CelebrationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-event-chapter]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          scale: 0.98,
          opacity: 0,
          duration: MOTION.duration.base,
          ease: MOTION.ease.editorial,
          scrollTrigger: {
            trigger: el,
            start: MOTION.scrollStart,
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="celebrations"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7EFE6]/70 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-[#3E5C48]">
            The Celebrations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C1B18] sm:text-5xl">
            Four Sacred &amp; Joyful Gatherings
          </h2>
          <p className="mt-4 font-serif text-lg italic text-[#6B4C43]">
            {weddingConfig.dates.celebrationRange} • Per-event timings &amp; venues to be announced
          </p>
          <OrnamentalDivider className="mx-auto mt-6 w-56" />
        </div>

        {/* Layered Editorial Event Chapters */}
        <div className="mt-16 space-y-12 sm:space-y-16">
          {weddingConfig.events.map((event, idx) => {
            const theme = PALETTE_STYLES[event.palette];
            const reversed = idx % 2 === 1;

            return (
              <article
                key={event.id}
                data-event-chapter
                className={`relative border ${theme.border} ${theme.surface} ${theme.frameRadius} p-6 shadow-[0_20px_55px_-28px_rgba(47,43,38,0.18)] sm:p-10 md:p-12`}
              >
                {/* Inner delicate dashed border */}
                <div
                  className={`pointer-events-none absolute inset-2.5 border border-dashed ${theme.border} opacity-50 ${theme.frameRadius}`}
                  aria-hidden="true"
                />

                <div
                  className={`relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12 ${
                    reversed ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Illustration + Subtitle */}
                  <div className="flex flex-row items-center gap-4 text-left md:col-span-4 md:flex-col md:justify-center md:text-center">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#C6A467]/35 bg-[#FAF7F2]/80 shadow-inner animate-sway md:my-5 md:h-32 md:w-32">
                      <EventIllustration kind={event.palette} className="h-14 w-14 md:h-24 md:w-24" />
                    </div>
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] ${theme.badge}`}
                      >
                        Celebration 0{idx + 1}
                      </span>
                      <p className={`mt-1.5 font-script text-2xl sm:text-3xl ${theme.accentText}`}>
                        {event.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="md:col-span-8">
                    <h3 className="font-serif text-3xl font-normal text-[#2F2B26] sm:text-4xl">
                      {event.name}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B6359]">
                      {event.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-2 gap-3.5 border-t border-[#C6A467]/25 pt-5 sm:mt-6 sm:gap-4 sm:pt-6">
                      <div className="flex items-start gap-3">
                        <Calendar className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                        <div>
                          <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B6359]">
                            Date
                          </dt>
                          <dd className="mt-0.5 font-serif text-lg text-[#2F2B26]">{event.date}</dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                        <div>
                          <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B6359]">
                            Time
                          </dt>
                          <dd className="mt-0.5 font-serif text-lg text-[#2F2B26]">{event.time}</dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                        <div>
                          <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B6359]">
                            Venue
                          </dt>
                          <dd className="mt-0.5 font-serif text-lg text-[#2F2B26]">{event.venue}</dd>
                          <dd className="font-sans text-xs text-[#6B6359]">{event.venueAddress}</dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Sparkles className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accentText}`} aria-hidden="true" />
                        <div>
                          <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#6B6359]">
                            Dress Code
                          </dt>
                          <dd className="mt-0.5 font-sans text-xs leading-relaxed text-[#2F2B26]">
                            {event.dressCode}
                          </dd>
                        </div>
                      </div>
                    </dl>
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
