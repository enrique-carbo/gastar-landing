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
      <div inert={guideOpen}>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg dark:focus:bg-teal-600"
        >
          Saltar al contenido
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="contenido" tabIndex={-1} className="focus:outline-none">
          <HeroSection onOpenGuide={openGuide} />
          <ConceptsSection />
          <RecipesSimulatorSection />
          <SecurityVaultSection />
          <GuideAndFaqSection onOpenGuide={openGuide} />
          <DownloadCtaSection />
        </main>

        <SiteFooter />
      </div>

      <UserGuideModal open={guideOpen} onClose={closeGuide} />
    </div>
  );
}
