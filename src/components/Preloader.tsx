import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const STRINGS = [
  { label: 'E', thickness: 2.2, delay: 0.05 },
  { label: 'A', thickness: 1.9, delay: 0.12 },
  { label: 'D', thickness: 1.6, delay: 0.19 },
  { label: 'G', thickness: 1.35, delay: 0.26 },
  { label: 'B', thickness: 1.1, delay: 0.33 },
  { label: 'e', thickness: 0.9, delay: 0.4 },
];

const Preloader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2350;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="preloader-wrapper"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.92 }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#050608',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 'clamp(1.5rem, 4vw, 3rem)',
        zIndex: 9999,
        overflow: 'hidden',
      }}
    >
      {/* Single Directional Top-Left Key Light */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-22%',
          left: '-14%',
          width: '72vw',
          height: '72vw',
          maxWidth: '820px',
          maxHeight: '820px',
          background:
            'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.18) 0%, rgba(212, 175, 55, 0.04) 42%, rgba(5, 6, 8, 0) 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Row: Brand Mark & Status */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.8rem',
          color: 'rgba(246, 238, 220, 0.72)',
          letterSpacing: '0.06em',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="tfs-location-dot" aria-hidden="true" />
          Bengaluru, Online
        </span>
        <span style={{ fontVariantNumeric: 'tabular-nums', color: '#ebd082', fontWeight: 700 }}>
          {String(progress).padStart(3, '0')}%
        </span>
      </div>

      {/* Center Stage: Emblem + 6 Resonating Guitar Strings + Monumental Name */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: 'min(760px, 100%)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {/* TFS Logo with Liquid / Water-Pour Fill Animation */}
        <div
          style={{
            position: 'relative',
            width: '128px',
            height: '128px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Thin Pouring Stream from above while filling */}
          {progress < 96 && (
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              style={{
                position: 'absolute',
                top: '-42px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '2.5px',
                height: '58px',
                borderRadius: '999px',
                background: 'linear-gradient(180deg, rgba(246,238,220,0) 0%, #f5d87e 45%, #d4af37 100%)',
                boxShadow: '0 0 10px rgba(212, 175, 55, 0.65)',
                zIndex: 1,
              }}
            />
          )}

          {/* Base Ghosted Logo Outline */}
          <img
            src="/images/logo_t.png"
            alt="The Fretboard Society"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              opacity: 0.16,
              filter: 'grayscale(1) brightness(0.9)',
            }}
          />

          {/* Masked Rising Liquid Wave Fill */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              WebkitMaskImage: 'url(/images/logo_t.png)',
              maskImage: 'url(/images/logo_t.png)',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              overflow: 'hidden',
              zIndex: 2,
            }}
          >
            {/* Full-color Logo revealed from bottom up by clipPath + wave crest */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: `${progress}%`,
                background: 'linear-gradient(180deg, #f7df94 0%, #d4af37 55%, #9c7a1c 100%)',
                transition: 'height 60ms linear',
              }}
            >
              {/* Animated Liquid Wave Crest */}
              <motion.svg
                viewBox="0 0 240 28"
                preserveAspectRatio="none"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: 0,
                  width: '200%',
                  height: '18px',
                }}
              >
                <path
                  d="M0 14 Q 30 2, 60 14 T 120 14 T 180 14 T 240 14 L 240 28 L 0 28 Z"
                  fill="#f7df94"
                />
              </motion.svg>
            </div>
          </div>
        </div>

        {/* 6 Horizontal Guitar Strings */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
            padding: '0.5rem 0',
          }}
        >
          {STRINGS.map((str) => (
            <div key={str.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span
                style={{
                  width: '16px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'rgba(235, 208, 130, 0.72)',
                  fontFamily: 'monospace',
                }}
              >
                {str.label}
              </span>
              <div style={{ position: 'relative', flex: 1, height: '6px', display: 'flex', alignItems: 'center' }}>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0.2 }}
                  animate={{
                    scaleX: 1,
                    opacity: [0.35, 0.95, 0.55],
                    y: [0, -1.5, 1.5, 0],
                  }}
                  transition={{
                    scaleX: { duration: 0.85, delay: str.delay, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 1.2, delay: str.delay + 0.3 },
                    y: { duration: 0.35, delay: str.delay + 0.55, repeat: 2, repeatType: 'mirror' },
                  }}
                  style={{
                    width: '100%',
                    height: `${str.thickness}px`,
                    transformOrigin: 'right center',
                    background:
                      'linear-gradient(90deg, rgba(235, 208, 130, 0.12) 0%, rgba(235, 208, 130, 0.9) 50%, rgba(246, 238, 220, 0.95) 100%)',
                    boxShadow: '0 0 10px rgba(212, 175, 55, 0.35)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          style={{ textAlign: 'center' }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 'clamp(1.25rem, 3.2vw, 2rem)',
              letterSpacing: '0.16em',
              color: '#f6eedc',
            }}
          >
            THE FRETBOARD SOCIETY
          </p>
        </motion.div>
      </div>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: 'min(760px, 100%)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '2px',
            background: 'rgba(255, 255, 255, 0.1)',
            overflow: 'hidden',
            borderRadius: '999px',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #d4af37, #f5d87e)',
              transition: 'width 60ms linear',
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'rgba(246, 238, 220, 0.5)' }}>
          <span>Tuning stage</span>
          <span>1-on-1 Guitar &amp; Ukulele</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
