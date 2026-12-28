import { useCallback, useState } from 'react';
import { ComingNextSection } from './components/ComingNextSection';
import { ContactSection } from './components/ContactSection';
import { DivisionModal } from './components/DivisionModal';
import { EcosystemSection } from './components/EcosystemSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { StudioModal } from './components/StudioModal';
import { VisionSection } from './components/VisionSection';
import { DIVISIONS, type DivisionId, type DivisionInfo } from './data/divisions';

export default function App() {
  const [activeDivisionId, setActiveDivisionId] = useState<DivisionId | null>(null);
  const [contactDivisionId, setContactDivisionId] = useState<DivisionId | null>(null);

  const handleSelectDivision = useCallback((id: DivisionId) => {
    if (id === 'ai') {
      window.location.assign('https://my-gevixa.vercel.app');
      return;
    }
    setActiveDivisionId(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveDivisionId(null);
  }, []);

  const handleConnectDivision = useCallback((division: DivisionInfo) => {
    setActiveDivisionId(null);
    setContactDivisionId(division.id);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const isStudioModalOpen = activeDivisionId === 'studio';
  const activeDivision =
    activeDivisionId && activeDivisionId !== 'studio' && activeDivisionId !== 'ai'
      ? DIVISIONS[activeDivisionId]
      : null;

  return (
    <div className="min-h-screen flex flex-col relative bg-surface text-on-surface overflow-x-clip">
      {/* Full-Viewport Continuous Moving Aurora Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="aurora-orb-1 absolute top-0 left-0 w-[62vmax] h-[62vmax] rounded-full blur-[110px]" />
        <div className="aurora-orb-2 absolute top-0 left-0 w-[58vmax] h-[58vmax] rounded-full blur-[110px]" />
        <div className="aurora-orb-3 absolute top-0 left-0 w-[54vmax] h-[54vmax] rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-surface/25" />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">
        <HeroSection />
        <EcosystemSection onSelectDivision={handleSelectDivision} />

        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px aurora-divider" />
        </div>

        <VisionSection />

        <div className="max-w-7xl mx-auto px-6">
          <div className="h-px aurora-divider" />
        </div>

        <ExperienceSection />
        <ComingNextSection onSelectDivision={handleSelectDivision} />
        <ContactSection
          selectedDivision={contactDivisionId}
          onClearDivision={() => setContactDivisionId(null)}
        />
      </main>

      <div className="relative z-10">
        <Footer onSelectDivision={handleSelectDivision} />
      </div>

      <StudioModal open={isStudioModalOpen} onClose={handleCloseModal} />

      <DivisionModal
        division={activeDivision}
        onClose={handleCloseModal}
        onConnect={handleConnectDivision}
      />
    </div>
  );
}
