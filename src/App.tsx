import { useState } from 'react';
import { FloatingNav } from './components/layout/FloatingNav';
import { Footer } from './components/layout/Footer';
import { AssessmentDrawer } from './components/layout/AssessmentDrawer';
import { HeroSection } from './components/sections/HeroSection';
import { ManifestoSection } from './components/sections/ManifestoSection';
import { SolarVideoSection } from './components/sections/SolarVideoSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { AuthorityStrip } from './components/ui/AuthorityStrip';
import { FluxBannerSection } from './components/sections/FluxBannerSection';
import { BentoMetricsSection } from './components/sections/BentoMetricsSection';
import { PortfolioEstimatorSection } from './components/sections/PortfolioEstimatorSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useMediaQuery } from './hooks/useMediaQuery';
import type { AssessmentPrefill } from './state/sceneStore';
import type { CustomerSegment } from './utils/solarCalculations';

export function App() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollTo } = useSmoothScroll(reducedMotion);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPrefill, setDrawerPrefill] = useState<AssessmentPrefill | null>(null);
  const [estimatorPreset, setEstimatorPreset] = useState<{ segment: CustomerSegment; version: number } | null>(null);

  const handleOpenAssessment = (prefill: AssessmentPrefill | null = null) => {
    setDrawerPrefill(prefill);
    setDrawerOpen(true);
  };

  const handleEstimateSegment = (segment: CustomerSegment) => {
    setDrawerPrefill({ segment });
    setEstimatorPreset((prev) => ({ segment, version: (prev?.version ?? 0) + 1 }));
    scrollTo('#estimator', -40);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <FloatingNav
        onNavigate={(id) => scrollTo(id, id === '#hero' ? 0 : -12)}
        onOpenAssessment={() => handleOpenAssessment(null)}
      />

      <main>
        {/* VIDEO A: Contained Hero Autoplay Product Overview */}
        <HeroSection
          onExploreFilm={() => scrollTo('#solar-film')}
          onExploreServices={() => scrollTo('#services', -12)}
          onOpenAssessment={() => handleOpenAssessment(null)}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />

        <ManifestoSection reducedMotion={reducedMotion} />

        {/* VIDEO B: Sole Active Scroll-Controlled Product Animation */}
        <SolarVideoSection
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onScrollToY={(y) => scrollTo(y)}
        />

        <ProcessSection reducedMotion={reducedMotion} />

        <ServicesSection
          onEstimateSegment={handleEstimateSegment}
          reducedMotion={reducedMotion}
        />

        <AuthorityStrip />

        <FluxBannerSection
          onNavigateProjects={() => scrollTo('#projects', -20)}
          reducedMotion={reducedMotion}
        />

        <BentoMetricsSection reducedMotion={reducedMotion} />

        <PortfolioEstimatorSection
          onLockSpecs={(prefill) => handleOpenAssessment(prefill)}
          estimatorPreset={estimatorPreset}
          reducedMotion={reducedMotion}
        />
      </main>

      <Footer
        onNavigate={(id) => scrollTo(id, -20)}
        onOpenAssessment={() => handleOpenAssessment(null)}
      />

      <AssessmentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        prefill={drawerPrefill}
      />
    </div>
  );
}

export default App;
