import { lazy, Suspense, useState } from 'react';
import { FloatingNav } from './components/layout/FloatingNav';
import { HeroSection } from './components/sections/HeroSection';
import { ManifestoSection } from './components/sections/ManifestoSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useMediaQuery } from './hooks/useMediaQuery';
import type { AssessmentPrefill } from './state/sceneStore';
import type { CustomerSegment } from './utils/solarCalculations';
import { trackConversion } from './utils/analytics';

const SolarVideoSection = lazy(() =>
  import('./components/sections/SolarVideoSection').then((m) => ({ default: m.SolarVideoSection }))
);
const ProcessSection = lazy(() =>
  import('./components/sections/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const ServicesSection = lazy(() =>
  import('./components/sections/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const AuthorityStrip = lazy(() =>
  import('./components/ui/AuthorityStrip').then((m) => ({ default: m.AuthorityStrip }))
);
const FluxBannerSection = lazy(() =>
  import('./components/sections/FluxBannerSection').then((m) => ({ default: m.FluxBannerSection }))
);
const BentoMetricsSection = lazy(() =>
  import('./components/sections/BentoMetricsSection').then((m) => ({ default: m.BentoMetricsSection }))
);
const PortfolioEstimatorSection = lazy(() =>
  import('./components/sections/PortfolioEstimatorSection').then((m) => ({ default: m.PortfolioEstimatorSection }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer }))
);
const AssessmentDrawer = lazy(() =>
  import('./components/layout/AssessmentDrawer').then((m) => ({ default: m.AssessmentDrawer }))
);

export function App() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const { scrollTo } = useSmoothScroll(reducedMotion);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPrefill, setDrawerPrefill] = useState<AssessmentPrefill | null>(null);
  const [estimatorPreset, setEstimatorPreset] = useState<{ segment: CustomerSegment; version: number } | null>(null);

  const handleOpenAssessment = (prefill: AssessmentPrefill | null = null, source = 'direct') => {
    setDrawerPrefill(prefill);
    setDrawerOpen(true);
    trackConversion('drawer_open', { segment: prefill?.segment, source });
  };

  const handleEstimateSegment = (segment: CustomerSegment) => {
    setDrawerPrefill({ segment });
    setEstimatorPreset((prev) => ({ segment, version: (prev?.version ?? 0) + 1 }));
    trackConversion('service_estimate_click', { segment, source: 'services_grid' });
    scrollTo('#estimator', -40);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <FloatingNav
        onNavigate={(id) => scrollTo(id, id === '#hero' ? 0 : -12)}
        onOpenAssessment={() => handleOpenAssessment(null, 'floating_nav')}
      />

      <main>
        {/* VIDEO A: Contained Hero Autoplay Product Overview */}
        <HeroSection
          onExploreFilm={() => scrollTo('#solar-film')}
          onExploreServices={() => {
            trackConversion('cta_click', { source: 'hero_explore_solutions' });
            scrollTo('#services', -12);
          }}
          onOpenAssessment={() => {
            trackConversion('cta_click', { source: 'hero_request_assessment' });
            handleOpenAssessment(null, 'hero');
          }}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />

        <ManifestoSection reducedMotion={reducedMotion} />

        <Suspense fallback={null}>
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
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer
          onNavigate={(id) => scrollTo(id, -20)}
          onOpenAssessment={() => handleOpenAssessment(null)}
        />

        <AssessmentDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          prefill={drawerPrefill}
        />
      </Suspense>
    </div>
  );
}

export default App;
