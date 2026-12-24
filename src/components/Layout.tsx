import AdmissionPopupAd from './AdmissionPopupAd';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Home',
  '/about': 'About TFS',
  '/classes': 'Classes',
  '/curriculum': 'The TFS Curriculum',
  '/schedule': 'Class Schedule',
  '/fees': 'Fees & Tuition',
  '/faq': 'Frequently Asked',
  '/contact': 'Contact',
  '/admissionform': 'Admission Form',
  '/feepayment': 'Fee Payment',
  '/terms': 'Terms & Conditions',
  '/privacypolicy': 'Privacy Policy',
};

function getRouteLabel(path: string): string {
  const normalized = path.toLowerCase().replace(/\/+$/, '') || '/';
  if (ROUTE_TITLES[normalized]) return ROUTE_TITLES[normalized];
  if (normalized.startsWith('/admissionform')) return 'Admission Form';
  if (normalized.startsWith('/feepayment')) return 'Fee Payment';
  if (normalized.startsWith('/tfscontrol')) return 'TFS Control';
  if (normalized.startsWith('/tfs-students')) return 'Student Portal';
  return 'The Fretboard Society';
}

const Layout = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef(location.pathname);

  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);

  const normalizedPath = location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const isStandalonePaymentRoute =
    normalizedPath === '/admissionform' ||
    normalizedPath === '/feepayment' ||
    normalizedPath.startsWith('/admissionform/') ||
    normalizedPath.startsWith('/feepayment/');

  const isPortalRoute =
    normalizedPath.startsWith('/tfscontrol') ||
    normalizedPath.startsWith('/tfs-students');

  const isFullScreenLockedRoute =
    normalizedPath === '/' ||
    normalizedPath === '/classes' ||
    normalizedPath === '/curriculum' ||
    normalizedPath === '/schedule' ||
    normalizedPath === '/fees';

  const isStandalone = isStandalonePaymentRoute || isPortalRoute;

  useEffect(() => {
    const wrapper = document.querySelector('.mac-window-wrapper') as HTMLElement;
    const content = document.querySelector('.mac-window-content') as HTMLElement;

    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Trigger Curtain Transition with Destination Page Name on route change
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      setTransitionLabel(getRouteLabel(location.pathname));

      const clearCurtain = window.setTimeout(() => {
        setTransitionLabel(null);
      }, 720);

      const scrollToTop = () => {
        lenisRef.current?.scrollTo(0, { immediate: true, force: true });
        const wrapper = document.querySelector('.mac-window-wrapper') as HTMLElement | null;
        if (wrapper) wrapper.scrollTop = 0;
        window.scrollTo(0, 0);
      };
      const t1 = window.setTimeout(scrollToTop, 180);

      return () => {
        window.clearTimeout(clearCurtain);
        window.clearTimeout(t1);
      };
    }
  }, [location.pathname, location.search]);

  return (
    <div className="mac-desktop">
      <div className="mac-window-wrapper">
        <div className="mac-window-content" style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
          {!isStandalone && <Navbar />}
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              lenisRef.current?.scrollTo(0, { immediate: true, force: true });
              const wrapper = document.querySelector('.mac-window-wrapper') as HTMLElement | null;
              if (wrapper) wrapper.scrollTop = 0;
              window.scrollTo(0, 0);
            }}
          >
            <motion.main
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ flex: 1, position: 'relative' }}
            >
              {outlet}
            </motion.main>
          </AnimatePresence>
          {!isStandalone && !isFullScreenLockedRoute && <Footer />}
        </div>
      </div>

      {/* Two-Tone Secondary (#071411 Emerald) + Accent (#d4af37 Gold & #150b0e Burgundy) Curtain Transition */}
      <AnimatePresence>
        {transitionLabel && (
          <motion.div
            key={`curtain-${transitionLabel}`}
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9800,
              background: 'linear-gradient(155deg, #071411 0%, #150b0e 100%)',
              borderTop: '3px solid #d4af37',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.85rem',
              pointerEvents: 'none',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.26, delay: 0.08 }}
              style={{ textAlign: 'center', padding: '0 1.5rem' }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: 'clamp(2rem, 5.5vw, 4rem)',
                  color: '#f6eedc',
                  letterSpacing: '-0.03em',
                }}
              >
                {transitionLabel}
              </h2>
              <div
                style={{
                  width: '56px',
                  height: '3px',
                  margin: '0.75rem auto 0',
                  borderRadius: '999px',
                  background: 'linear-gradient(90deg, #d4af37, #f5d87e)',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AdmissionPopupAd />
    </div>
  );
};

export default Layout;
