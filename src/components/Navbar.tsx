import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const normalizedPath = location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const isHome = normalizedPath === '/';
  const isStandalone =
    normalizedPath === '/admissionform' ||
    normalizedPath === '/feepayment' ||
    normalizedPath.startsWith('/admissionform/') ||
    normalizedPath.startsWith('/feepayment/') ||
    normalizedPath.startsWith('/tfscontrol') ||
    normalizedPath.startsWith('/tfs-students');

  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [heroVisible, setHeroVisible] = useState(() => !isHome);

  useEffect(() => {
    if (!isHome) {
      setHeroVisible(true);
      return;
    }

    const handleVisibility = (e: Event) => {
      const detail = (e as CustomEvent<{ visible?: boolean }>).detail;
      if (typeof detail?.visible === 'boolean') {
        setHeroVisible(detail.visible);
      }
    };

    window.addEventListener('tfs:navbar-visibility', handleVisibility);
    return () => window.removeEventListener('tfs:navbar-visibility', handleVisibility);
  }, [isHome]);

  useEffect(() => {
    if (isStandalone) return;
    const handleResize = () => {
      const mobile = window.innerWidth <= 860;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isStandalone]);

  if (isStandalone) {
    return null;
  }

  const navLinks = [
    { name: 'Classes', path: '/classes' },
    { name: 'Curriculum', path: '/curriculum' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Fees', path: '/fees' },
  ];

  const isVisible = !isHome || heroVisible;
  const activeSliderPath = hoveredPath ?? (navLinks.some((l) => l.path === normalizedPath) ? normalizedPath : null);

  return (
    <header
      style={{
        position: 'fixed',
        top: '0.85rem',
        left: '50%',
        width: 'min(1220px, calc(100vw - 1.5rem))',
        zIndex: 900,
        borderRadius: isMobile && menuOpen ? '24px' : '999px',
        background: 'linear-gradient(135deg, rgba(22, 24, 32, 0.62) 0%, rgba(10, 12, 18, 0.48) 100%)',
        backdropFilter: 'blur(28px) saturate(185%)',
        WebkitBackdropFilter: 'blur(28px) saturate(185%)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow:
          '0 18px 45px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 0 24px rgba(212, 175, 55, 0.06)',
        transform: isVisible ? 'translate(-50%, 0)' : 'translate(-50%, -140%)',
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
      }}
    >
      <div
        style={{
          padding: '0.52rem 0.65rem 0.52rem clamp(1rem, 2.5vw, 1.45rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            minWidth: 0,
          }}
        >
          <img
            src="/images/logo_t.png"
            alt="The Fretboard Society"
            style={{ height: '28px', width: 'auto', flexShrink: 0 }}
          />
          <span
            style={{
              color: '#f6eedc',
              fontWeight: 700,
              fontSize: 'clamp(0.72rem, 2.8vw, 0.84rem)',
              letterSpacing: '0.07em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            THE FRETBOARD SOCIETY
          </span>
        </Link>

        {/* Curved-Inward Recessed Sliding Menu Track (Desktop) */}
        {!isMobile && (
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredPath(null)}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
              padding: '0.28rem 0.35rem',
              borderRadius: '999px',
              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.56) 0%, rgba(255, 255, 255, 0.04) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow:
                'inset 0 4px 12px rgba(0, 0, 0, 0.82), inset 0 -1px 0 rgba(255, 255, 255, 0.16), 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            {navLinks.map((link) => {
              const isSelected = activeSliderPath === link.path;
              const isRouteActive = normalizedPath === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredPath(link.path)}
                  style={{
                    position: 'relative',
                    padding: '0.48rem 1.2rem',
                    borderRadius: '999px',
                    color: isSelected || isRouteActive ? '#f3da8b' : 'rgba(255, 255, 255, 0.8)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    lineHeight: 1.2,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.2s ease',
                    zIndex: 1,
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tfs-nav-slider-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34, mass: 0.75 }}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '999px',
                        background:
                          'linear-gradient(180deg, rgba(212, 175, 55, 0.3) 0%, rgba(212, 175, 55, 0.12) 100%)',
                        border: '1px solid rgba(212, 175, 55, 0.48)',
                        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
                        zIndex: -1,
                      }}
                    />
                  )}
                  <motion.span
                    style={{ display: 'inline-block' }}
                    animate={{ y: isSelected ? -0.5 : 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {link.name}
                  </motion.span>
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Actions / Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
          <Link
            to="/admissionform"
            onClick={() => setMenuOpen(false)}
            className="tfs-btn-gold"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.56rem 1.25rem',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
              color: '#08090c',
              fontSize: '0.84rem',
              fontWeight: 700,
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              boxShadow: '0 6px 18px rgba(212, 175, 55, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
            }}
          >
            Apply now
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dropdown Drawer with Recessed Slider */}
      {isMobile && menuOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            padding: '0.75rem 1rem 1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              overflowX: 'auto',
              gap: '0.3rem',
              padding: '0.3rem',
              borderRadius: '999px',
              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(255, 255, 255, 0.04) 100%)',
              boxShadow: 'inset 0 3px 10px rgba(0, 0, 0, 0.8), inset 0 -1px 0 rgba(255, 255, 255, 0.12)',
            }}
          >
            {navLinks.map((link) => {
              const isActive = normalizedPath === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    flex: '1 0 auto',
                    textAlign: 'center',
                    padding: '0.5rem 0.85rem',
                    borderRadius: '999px',
                    background: isActive ? 'rgba(212, 175, 55, 0.22)' : 'transparent',
                    border: isActive ? '1px solid rgba(212, 175, 55, 0.4)' : '1px solid transparent',
                    color: isActive ? '#ebd082' : '#fff',
                    fontSize: '0.86rem',
                    fontWeight: isActive ? 600 : 500,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
