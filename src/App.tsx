import { useCallback, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { SiteFooter } from './components/layout/SiteFooter';
import { UserGuideModal } from './components/modals/UserGuideModal';
import { ConceptsSection } from './components/sections/ConceptsSection';
import { DownloadCtaSection } from './components/sections/DownloadCtaSection';
import { GuideAndFaqSection } from './components/sections/GuideAndFaqSection';
import { HeroSection } from './components/sections/HeroSection';
import { RecipesSimulatorSection } from './components/sections/RecipesSimulatorSection';
import { SecurityVaultSection } from './components/sections/SecurityVaultSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [guideOpen, setGuideOpen] = useState(false);
  const openGuide = useCallback(() => setGuideOpen(true), []);
  const closeGuide = useCallback(() => setGuideOpen(false), []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />

      <main>
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenGuide={openGuide}
        />
        <ConceptsSection />
        <RecipesSimulatorSection />
        <SecurityVaultSection />
        <GuideAndFaqSection onOpenGuide={openGuide} />
        <DownloadCtaSection />
      </main>

      <SiteFooter theme={theme} onToggleTheme={toggleTheme} />
      <UserGuideModal open={guideOpen} onClose={closeGuide} />
    </div>
  );
}
