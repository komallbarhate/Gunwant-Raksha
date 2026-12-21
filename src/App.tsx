import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AmbientBackground } from './components/AmbientBackground';
import { CelebrationsSection } from './components/CelebrationsSection';
import { ClosingFooter } from './components/ClosingFooter';
import { CountdownSection } from './components/CountdownSection';
import { CoupleSection } from './components/CoupleSection';
import { FloatingPetals } from './components/FloatingPetals';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OpeningInvitation } from './components/OpeningInvitation';
import { OurStorySection } from './components/OurStorySection';
import { VenueSection } from './components/VenueSection';
import { usePrefersReducedMotion } from './styles/motion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [opened, setOpened] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!opened || reducedMotion) return;

    const lenis = new Lenis({
      duration: 0.95,
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [opened, reducedMotion]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#2F2B26]">
      <OpeningInvitation onOpened={() => setOpened(true)} />
      <AmbientBackground active={opened} />
      <FloatingPetals active={opened} />
      <Navbar visible={opened} onNavigate={scrollToSection} />

      <main className="relative z-10">
        <HeroSection ready={opened} onExplore={() => scrollToSection('couple')} />
        <CoupleSection />
        <OurStorySection />
        <CelebrationsSection />
        <CountdownSection />
        <GallerySection />
        <VenueSection />
      </main>

      <div className="relative z-10">
        <ClosingFooter />
      </div>
    </div>
  );
}

export default App;
