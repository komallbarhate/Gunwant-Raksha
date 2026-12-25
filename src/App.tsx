import { useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AmbientBackground } from './components/AmbientBackground';
import { CelebrationsSection } from './components/CelebrationsSection';
import { ClosingFooter } from './components/ClosingFooter';
import { CountdownSection } from './components/CountdownSection';
import { CoupleSection } from './components/CoupleSection';
import { FloatingPetals } from './components/FloatingPetals';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { OpeningInvitation } from './components/OpeningInvitation';
import { OurStorySection } from './components/OurStorySection';
import { VenueSection } from './components/VenueSection';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ force3D: true });
gsap.ticker.lagSmoothing(0);

export function App() {
  const [opened, setOpened] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#2F2B26]">
      <OpeningInvitation onOpened={() => setOpened(true)} />
      <AmbientBackground active={opened} />
      <FloatingPetals active={opened} />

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
