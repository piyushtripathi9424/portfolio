import { useCallback, useState } from 'react';
import { StoneLoader } from './components/atmosphere/StoneLoader';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SkipLink } from './components/layout/SkipLink';
import { AboutSection } from './sections/AboutSection';
import { AttributesSection } from './sections/AttributesSection';
import { CovenantsSection } from './sections/CovenantsSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SummonSection } from './sections/SummonSection';
import { Year1Section } from './sections/Year1Section';

const LOADER_SESSION_KEY = 'tfk_loader_seen_v1';

export function App() {
  const [showLoader, setShowLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(LOADER_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [heroImageReady, setHeroImageReady] = useState(false);

  const handleDismissLoader = useCallback(() => {
    setShowLoader(false);
    try {
      window.sessionStorage.setItem(LOADER_SESSION_KEY, '1');
    } catch {
      // Ignore privacy mode storage restriction.
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-bg text-parchment">
      {showLoader && <StoneLoader ready={heroImageReady} onDismiss={handleDismissLoader} />}
      <SkipLink />
      <Navbar />
      <main id="main-content">
        <HeroSection onHeroAssetReady={() => setHeroImageReady(true)} />
        <AboutSection />
        <Year1Section />
        <AttributesSection />
        <ProjectsSection />
        <CovenantsSection />
        <SummonSection />
      </main>
      <Footer />
    </div>
  );
}
