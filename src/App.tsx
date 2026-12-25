import { useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BlessingsCoupleSection } from './components/BlessingsCoupleSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { ClosingFooter } from './components/ClosingFooter';
import { CountdownSection } from './components/CountdownSection';
import { DressCodeSection } from './components/DressCodeSection';
import { FloatingPetals } from './components/FloatingPetals';
import { HeroSection } from './components/HeroSection';
import { OpeningInvitation } from './components/OpeningInvitation';
import { ScratchDateSection } from './components/ScratchDateSection';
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
    <div className="relative min-h-screen bg-white text-[#2A1E22]">
      <OpeningInvitation onOpened={() => setOpened(true)} />
      <FloatingPetals active={opened} />

      <main className="relative z-10">
        <HeroSection ready={opened} onExplore={() => scrollToSection('scratch-date')} />
        <ScratchDateSection />
        <CountdownSection />
        <BlessingsCoupleSection />
        <CelebrationsSection />
        <VenueSection />
        <DressCodeSection />
      </main>

      <div className="relative z-10">
        <ClosingFooter />
      </div>
    </div>
  );
}

export default App;
