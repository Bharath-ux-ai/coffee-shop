import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { HeroVideoSection } from './components/HeroVideoSection';
import { BrandStorySection } from './components/BrandStorySection';
import { SignatureCollectionSection } from './components/SignatureCollectionSection';
import { InteractiveMenuSection } from './components/InteractiveMenuSection';
import { BeanToBrewSection } from './components/BeanToBrewSection';
import { CafeExperienceSection } from './components/CafeExperienceSection';
import { VisitUsSection } from './components/VisitUsSection';
import { FooterSection } from './components/FooterSection';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';
import { ReservationModal } from './components/ReservationModal';
import { FloatingControls } from './components/FloatingControls';
import { destroySmoothScroll, getLenis, initSmoothScroll } from './utils/smoothScroll';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const lenis = initSmoothScroll();
    lenis?.scrollTo(0, { immediate: true });

    const resetOnLoad = () => {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true });
    };
    window.addEventListener('load', resetOnLoad);

    return () => {
      window.removeEventListener('load', resetOnLoad);
      destroySmoothScroll();
    };
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (mobileMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileMenuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <div className="relative min-h-screen bg-[#17110E] text-[#E9DFD0]">
          <ScrollProgress />
          <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
          <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

          <main>
            <HeroVideoSection />
            <BrandStorySection />
            <SignatureCollectionSection />
            <InteractiveMenuSection />
            <BeanToBrewSection />
            <CafeExperienceSection />
            <VisitUsSection />
          </main>

          <FooterSection />

          <CartDrawer />
          <ReservationModal />
          <FloatingControls />
        </div>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
