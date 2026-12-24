import { useCallback, useEffect, useRef, useState } from 'react';
import { Phone } from 'lucide-react';
import LocationIndicator from '../components/LocationIndicator';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HeroGuitar3D, { type HeroGuitarPhase } from '../components/HeroGuitar3D';

const TOTAL_SECTIONS = 4;

const dispatchNavbar = (visible: boolean) => {
  window.dispatchEvent(new CustomEvent('tfs:navbar-visibility', { detail: { visible } }));
};

const PILLARS = [
  {
    id: 'chords',
    title: 'Chords and Scales',
    tag: 'Fretboard fluency',
    desc: 'Open and barre voicings, CAGED neck mapping, major and minor modes, and voice-leading transitions.',
    outcome: 'Navigate the entire neck by ear and interval shape instead of memorizing isolated fret numbers.',
  },
  {
    id: 'fingerstyle',
    title: 'Fingerstyle',
    tag: 'Right-hand control',
    desc: 'Thumb-and-finger independence, Travis picking, arpeggio clarity, and percussive acoustic accompaniment.',
    outcome: 'Play bass, harmony, and melody simultaneously with clean tone and balanced dynamics.',
  },
  {
    id: 'theory',
    title: 'Music Theory',
    tag: 'Applied harmony',
    desc: 'Interval recognition, chord construction, key signatures, and ear training applied straight on the strings.',
    outcome: 'Understand why progressions resolve and transcribe songs directly onto your instrument.',
  },
  {
    id: 'songwriting',
    title: 'Songwriting Add-ons',
    tag: '+₹500 / month elective',
    desc: 'Optional Song Writing and Music Composing mentorship to turn riffs into complete original arrangements.',
    outcome: 'Structure verses, choruses, harmonic substitutions, and original instrumental pieces.',
  },
];

const Home = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [activePillar, setActivePillar] = useState(0);
  const [guitarPhase, setGuitarPhase] = useState<HeroGuitarPhase>('init');
  const [showText, setShowText] = useState(false);
  const [showCorners, setShowCorners] = useState(false);
  const [showCta, setShowCta] = useState(false);
  const [innerRevealed, setInnerRevealed] = useState(false);

  const activeSectionRef = useRef(0);
  const isAnimatingRef = useRef(true);
  const timersRef = useRef<number[]>([]);
  const touchStartYRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const playHeroEnter = useCallback(() => {
    clearTimers();
    isAnimatingRef.current = true;
    setGuitarPhase('init');
    setShowText(false);
    setShowCorners(false);
    setShowCta(false);
    dispatchNavbar(false);

    schedule(() => setGuitarPhase('slide-in'), 120);
    schedule(() => {
      setGuitarPhase('turn-in');
      setShowText(true);
    }, 1000);
    schedule(() => {
      setGuitarPhase('ready');
      dispatchNavbar(true);
    }, 1850);
    schedule(() => setShowCorners(true), 2150);
    schedule(() => setShowCta(true), 2450);
    schedule(() => {
      isAnimatingRef.current = false;
    }, 2850);
  }, [clearTimers, schedule]);

  const playHeroExit = useCallback(
    (onDone: () => void) => {
      clearTimers();
      isAnimatingRef.current = true;

      setShowCta(false);
      schedule(() => setShowCorners(false), 180);
      schedule(() => dispatchNavbar(false), 360);
      schedule(() => {
        setShowText(false);
        setGuitarPhase('exit-turn');
      }, 540);
      schedule(() => {
        setGuitarPhase('exit-slide');
      }, 1050);
      schedule(onDone, 1550);
    },
    [clearTimers, schedule]
  );

  useEffect(() => {
    const win = window as unknown as { __tfsPreloaderDone?: boolean };

    if (win.__tfsPreloaderDone) {
      playHeroEnter();
      return () => {
        clearTimers();
        dispatchNavbar(true);
      };
    }

    dispatchNavbar(false);
    isAnimatingRef.current = true;

    const onPreloaderDone = () => {
      playHeroEnter();
    };

    window.addEventListener('tfs:preloader-done', onPreloaderDone, { once: true });
    return () => {
      window.removeEventListener('tfs:preloader-done', onPreloaderDone);
      clearTimers();
      dispatchNavbar(true);
    };
  }, [playHeroEnter, clearTimers]);

  const goToSection = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(TOTAL_SECTIONS - 1, nextIndex));
      const current = activeSectionRef.current;
      if (clamped === current || isAnimatingRef.current) return;

      isAnimatingRef.current = true;

      if (current === 0 && clamped > 0) {
        playHeroExit(() => {
          activeSectionRef.current = clamped;
          setActiveSection(clamped);
          setInnerRevealed(false);
          dispatchNavbar(true);
          schedule(() => setInnerRevealed(true), 80);
          schedule(() => {
            isAnimatingRef.current = false;
          }, 950);
        });
        return;
      }

      if (clamped === 0 && current > 0) {
        setInnerRevealed(false);
        schedule(() => {
          activeSectionRef.current = 0;
          setActiveSection(0);
          playHeroEnter();
        }, 520);
        return;
      }

      setInnerRevealed(false);
      schedule(() => {
        activeSectionRef.current = clamped;
        setActiveSection(clamped);
        schedule(() => setInnerRevealed(true), 90);
        schedule(() => {
          isAnimatingRef.current = false;
        }, 950);
      }, 520);
    },
    [playHeroEnter, playHeroExit, schedule]
  );

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isAnimatingRef.current || Math.abs(e.deltaY) < 18) return;
      if (e.deltaY > 0) {
        goToSection(activeSectionRef.current + 1);
      } else {
        goToSection(activeSectionRef.current - 1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        goToSection(activeSectionRef.current + 1);
      } else if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        goToSection(activeSectionRef.current - 1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartYRef.current === null || isAnimatingRef.current) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 42) return;
      if (diff > 0) {
        goToSection(activeSectionRef.current + 1);
      } else {
        goToSection(activeSectionRef.current - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [goToSection]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
        overflow: 'hidden',
        background: '#050608',
      }}
    >
      <AnimatePresence mode="wait">
        {/* SECTION 0: HERO (Midnight Obsidian #050608) */}
        {activeSection === 0 && (
          <motion.section
            key="section-hero"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              height: '100dvh',
              width: '100%',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 'clamp(5.75rem, 10.5vh, 6.5rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 3.5vh, 2.25rem)',
              background: '#050608',
              boxSizing: 'border-box',
            }}
          >
            <div
              aria-hidden="true"
              className="tfs-hero-keylight"
              style={{
                position: 'absolute',
                top: '-18%',
                left: '-12%',
                width: '78vw',
                height: '78vw',
                maxWidth: '980px',
                maxHeight: '980px',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(212, 175, 55, 0.22) 0%, rgba(212, 175, 55, 0.06) 40%, rgba(5, 6, 8, 0) 72%)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />

            <motion.div
              animate={{ opacity: showCorners ? 1 : 0, y: showCorners ? 0 : -12 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                fontSize: '0.84rem',
                fontWeight: 500,
                letterSpacing: '0.02em',
                color: 'rgba(246, 238, 220, 0.84)',
                flexShrink: 0,
              }}
            >
              <LocationIndicator label="Bengaluru, Online" showOnline />
              <span style={{ textAlign: 'right' }}>17+ years teaching</span>
            </motion.div>

            <div
              style={{
                position: 'relative',
                flex: '1 1 auto',
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(2.4rem, 6.5vh, 4.75rem)',
              }}
            >
              <motion.h1
                className="tfs-hero-title-3d"
                animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : -80 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  margin: 0,
                  width: '100%',
                  textAlign: 'center',
                  fontSize: 'clamp(2.4rem, 8.8vw, 7.2rem)',
                  lineHeight: 0.94,
                  letterSpacing: '-0.04em',
                  userSelect: 'none',
                  zIndex: 3,
                }}
              >
                The Fretboard
              </motion.h1>

              <HeroGuitar3D phase={guitarPhase} />

              <motion.p
                aria-hidden="true"
                className="tfs-hero-title-3d-gold"
                animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 80 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  margin: 0,
                  width: '100%',
                  textAlign: 'center',
                  fontSize: 'clamp(2.4rem, 8.8vw, 7.2rem)',
                  lineHeight: 0.94,
                  letterSpacing: '-0.04em',
                  userSelect: 'none',
                  zIndex: 3,
                }}
              >
                Society
              </motion.p>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
                flexShrink: 0,
              }}
            >
              <motion.div
                animate={{ opacity: showCorners ? 1 : 0, y: showCorners ? 0 : 12 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1rem',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  color: 'rgba(246, 238, 220, 0.84)',
                }}
              >
                <span>Ultimate Guitar</span>
                <span style={{ textAlign: 'right', color: '#ebd082', fontWeight: 600 }}>From ₹900 / month</span>
              </motion.div>

              <motion.div
                animate={{ opacity: showCta ? 1 : 0, y: showCta ? 0 : 28 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  margin: '0 auto',
                  width: 'min(640px, 100%)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.65rem 0.75rem 0.65rem 1.15rem',
                  borderRadius: '16px',
                  background: 'rgba(18, 20, 28, 0.68)',
                  backdropFilter: 'blur(24px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(24px) saturate(165%)',
                  border: '1px solid rgba(212, 175, 55, 0.32)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                  <strong style={{ color: '#fff', fontSize: '0.94rem', fontWeight: 600 }}>
                    1-on-1 Guitar and Ukulele Lessons
                  </strong>
                  <span style={{ color: '#ebd082', fontSize: '0.82rem', fontWeight: 600 }}>
                    ₹900 / month online, ₹1,300 home tuition
                  </span>
                </div>

                <Link
                  to="/admissionform"
                  className="tfs-btn-gold"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.7rem 1.45rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Apply for admission
                </Link>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* SECTION 1: ASYMMETRIC SPLIT EDITORIAL — WARM CHAMPAGNE IVORY (#f4efe6) */}
        {activeSection === 1 && (
          <motion.section
            key="section-tracks"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.94, opacity: 0.6 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 0.96, opacity: 0.6 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              height: '100dvh',
              width: '100%',
              background: '#f4efe6',
              color: '#0b0c10',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(5rem, 9vh, 6.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 4vh, 2.5rem)',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div
              className="container"
              style={{
                maxWidth: '1140px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: 'clamp(1.75rem, 4vw, 4rem)',
                alignItems: 'center',
              }}
            >
              {/* Left Editorial Narrative + Verifiable Specs */}
              <div>
                <motion.h2
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 32 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  style={{
                    color: '#0b0c10',
                    fontSize: 'clamp(1.85rem, 3.8vw, 3.1rem)',
                    lineHeight: 1.05,
                    marginBottom: '1rem',
                  }}
                >
                  Learn how the fretboard works in 1-on-1 weekly sessions.
                </motion.h2>
                <motion.p
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 24 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  style={{
                    color: 'rgba(11, 12, 16, 0.75)',
                    fontSize: 'clamp(0.95rem, 1.6vw, 1.08rem)',
                    lineHeight: 1.65,
                    marginBottom: '1.75rem',
                  }}
                >
                  Led by founder Sankha Saha, TFS replaces rote song memorization with the CAGED system, interval mapping, rhythmic subdivision, and ear training tailored to your pace.
                </motion.p>

                <motion.div
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 20 }}
                  transition={{ duration: 0.45, delay: 0.2 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
                    gap: '1rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(11, 12, 16, 0.15)',
                  }}
                >
                  {[
                    { value: '17+ yrs', label: 'Teaching experience' },
                    { value: '1-on-1', label: 'Personal coaching' },
                    { value: '3 tracks', label: 'Guitar and Ukulele' },
                  ].map((stat) => (
                    <motion.div
                      key={stat.value}
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                      style={{
                        padding: '0.5rem 0.6rem',
                        borderRadius: '10px',
                        cursor: 'default',
                      }}
                    >
                      <strong style={{ display: 'block', fontSize: '1.45rem', color: '#0b0c10' }}>{stat.value}</strong>
                      <span style={{ fontSize: '0.8rem', color: 'rgba(11, 12, 16, 0.65)' }}>{stat.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Right Stacked Instrument Track Rows with Interactive Hover */}
              <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(11, 12, 16, 0.15)' }}>
                {[
                  {
                    title: 'Acoustic Guitar',
                    meta: 'Online ₹900/mo, Home Tuition ₹1,300/mo, Home Visit ₹1,500/mo',
                    desc: '4 progressive levels: Beginner Chords, Fingerstyle, Intermediate, and Advanced Harmony.',
                    to: '/curriculum',
                    linkLabel: 'Explore guitar curriculum',
                    delay: 0.16,
                  },
                  {
                    title: 'Standard Ukulele',
                    meta: 'Online ₹900/mo, Home Tuition ₹1,300/mo, Home Visit ₹1,500/mo',
                    desc: '4-string chord transitions, contemporary strumming, and solo fingerstyle tabs.',
                    to: '/classes',
                    linkLabel: 'View ukulele classes',
                    delay: 0.24,
                  },
                  {
                    title: 'Dotara Ukulele',
                    meta: 'Bengaluru Home Tuition ₹1,500/mo',
                    desc: 'Traditional Indian folk strumming, open drone accompaniment, and Dotara fingerpicking.',
                    to: '/fees',
                    linkLabel: 'See tuition plans',
                    delay: 0.32,
                  },
                ].map((track) => (
                  <motion.div
                    key={track.title}
                    animate={{ opacity: innerRevealed ? 1 : 0, x: innerRevealed ? 0 : 28 }}
                    whileHover={{
                      x: 8,
                      backgroundColor: 'rgba(143, 107, 18, 0.08)',
                    }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      padding: '1.1rem 0.9rem',
                      borderBottom: '1px solid rgba(11, 12, 16, 0.15)',
                      borderRadius: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.3rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <h3 style={{ color: '#0b0c10', fontSize: '1.2rem', margin: 0 }}>{track.title}</h3>
                      <Link to={track.to} style={{ color: '#8a640e', fontSize: '0.84rem', fontWeight: 700 }}>
                        {track.linkLabel} &rarr;
                      </Link>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#8a640e' }}>{track.meta}</span>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(11, 12, 16, 0.72)', lineHeight: 1.5 }}>
                      {track.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: INTERACTIVE SPLIT PILLARS + PRACTICE CYCLE — DEEP EMERALD (#071411) */}
        {activeSection === 2 && (
          <motion.section
            key="section-pillars"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.94, opacity: 0.6 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 0.96, opacity: 0.6 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              height: '100dvh',
              width: '100%',
              background: '#071411',
              color: '#f4efe6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(5rem, 9vh, 6.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 4vh, 2.5rem)',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div
              className="container"
              style={{
                maxWidth: '1140px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: 'clamp(1.75rem, 4vw, 3.5rem)',
                alignItems: 'center',
              }}
            >
              {/* Left: Heading + Interactive Hover/Select Pillar List */}
              <div>
                <motion.h2
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 30 }}
                  transition={{ duration: 0.45, delay: 0.04 }}
                  style={{ color: '#ebd082', fontSize: 'clamp(1.85rem, 3.6vw, 2.9rem)', margin: '0 0 0.5rem' }}
                >
                  Four pillars of every lesson
                </motion.h2>
                <motion.p
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 22 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  style={{ color: 'rgba(244, 239, 230, 0.72)', margin: '0 0 1.4rem', fontSize: '0.95rem' }}
                >
                  Hover or select a pillar to inspect what you build each week.
                </motion.p>

                <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(235, 208, 130, 0.18)' }}>
                  {PILLARS.map((pillar, idx) => {
                    const isFocused = activePillar === idx;
                    return (
                      <motion.button
                        key={pillar.id}
                        type="button"
                        onMouseEnter={() => setActivePillar(idx)}
                        onClick={() => setActivePillar(idx)}
                        animate={{ opacity: innerRevealed ? 1 : 0, x: innerRevealed ? 0 : -24 }}
                        transition={{ duration: 0.4, delay: 0.14 + idx * 0.06 }}
                        style={{
                          position: 'relative',
                          width: '100%',
                          textAlign: 'left',
                          background: 'transparent',
                          border: 0,
                          borderBottom: '1px solid rgba(235, 208, 130, 0.18)',
                          padding: '1rem 0.9rem',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '1rem',
                          font: 'inherit',
                        }}
                      >
                        {isFocused && (
                          <motion.span
                            layoutId="tfs-pillar-highlight"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            style={{
                              position: 'absolute',
                              inset: '4px 0',
                              borderRadius: '12px',
                              background: 'rgba(235, 208, 130, 0.1)',
                              borderLeft: '3px solid #ebd082',
                              zIndex: 0,
                            }}
                          />
                        )}
                        <span style={{ position: 'relative', zIndex: 1, color: isFocused ? '#fff' : 'rgba(244, 239, 230, 0.72)', fontSize: '1.15rem', fontWeight: isFocused ? 700 : 500 }}>
                          {pillar.title}
                        </span>
                        <span style={{ position: 'relative', zIndex: 1, color: '#ebd082', fontSize: '0.78rem', fontWeight: 600 }}>
                          {pillar.tag}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Focused Pillar Spotlight + 5-Step Practice Cycle */}
              <motion.div
                animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 28 }}
                transition={{ duration: 0.45, delay: 0.22 }}
                style={{
                  padding: 'clamp(1.35rem, 3vw, 2rem)',
                  borderRadius: '20px',
                  border: '1px solid rgba(235, 208, 130, 0.26)',
                  background: 'linear-gradient(145deg, rgba(235, 208, 130, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.1rem',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#ebd082' }}>
                  {PILLARS[activePillar].tag}
                </span>
                <h3 style={{ color: '#fff', fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', margin: 0 }}>
                  {PILLARS[activePillar].title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.65, color: 'rgba(244, 239, 230, 0.85)' }}>
                  {PILLARS[activePillar].desc}
                </p>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'rgba(235, 208, 130, 0.9)', paddingTop: '0.65rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  {PILLARS[activePillar].outcome}
                </p>

                <div style={{ paddingTop: '0.5rem' }}>
                  <span style={{ display: 'block', fontSize: '0.78rem', color: 'rgba(244, 239, 230, 0.6)', marginBottom: '0.55rem' }}>
                    Five-step practice cycle
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['01 Learn', '02 Understand', '03 Practise', '04 Play', '05 Create'].map((step) => (
                      <span
                        key={step}
                        className="tfs-pill"
                        style={{
                          padding: '0.44rem 0.95rem',
                          fontSize: '0.8rem',
                          color: '#ebd082',
                          border: '1px solid rgba(235, 208, 130, 0.3)',
                          background: 'linear-gradient(180deg, rgba(235, 208, 130, 0.12) 0%, rgba(0, 0, 0, 0.25) 100%)',
                          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.14)',
                        }}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* SECTION 3: SCHEDULE & TUITION LEDGER + FOOTER — DEEP BURGUNDY (#150b0e) */}
        {activeSection === 3 && (
          <motion.section
            key="section-schedule"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.94, opacity: 0.6 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 0.96, opacity: 0.6 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              height: '100dvh',
              width: '100%',
              background: '#150b0e',
              color: '#f4efe6',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 'clamp(5rem, 9vh, 6.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.25rem, 3vh, 2rem)',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div
              className="container"
              style={{
                maxWidth: '1140px',
                width: '100%',
                margin: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(1.35rem, 3vh, 2.25rem)',
              }}
            >
              {/* Top Panoramic Header + Actions */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1.25rem',
                }}
              >
                <div style={{ maxWidth: '620px' }}>
                  <motion.h2
                    animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 30 }}
                    transition={{ duration: 0.45, delay: 0.04 }}
                    style={{ color: '#f4efe6', fontSize: 'clamp(1.8rem, 3.6vw, 2.95rem)', margin: '0 0 0.55rem' }}
                  >
                    Weekend slots that fit work and school.
                  </motion.h2>
                  <motion.p
                    animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 22 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    style={{ color: 'rgba(244, 239, 230, 0.76)', fontSize: '0.96rem', lineHeight: 1.58, margin: 0 }}
                  >
                    Five weekly 1-on-1 windows across Friday, Saturday, and Sunday in Bengaluru or live online.
                  </motion.p>
                </div>

                <motion.div
                  animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 20 }}
                  transition={{ duration: 0.45, delay: 0.16 }}
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}
                >
                  <Link
                    to="/admissionform"
                    className="tfs-btn-gold"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.78rem 1.5rem',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                      color: '#08090c',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    Apply for admission
                  </Link>
                  <Link to="/schedule" className="btn tfs-btn-ghost">
                    Book trial session
                  </Link>
                </motion.div>
              </div>

              {/* 3-Column Interactive Day Timetable Strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1rem',
                }}
              >
                {[
                  {
                    day: 'Friday',
                    slots: ['8:00 PM – 11:00 PM'],
                    note: 'Evening 1-on-1 Studio & Online',
                    delay: 0.18,
                  },
                  {
                    day: 'Saturday',
                    slots: ['10:00 AM – 1:00 PM', '7:00 PM – 11:00 PM'],
                    note: 'Morning & Evening Windows',
                    delay: 0.24,
                  },
                  {
                    day: 'Sunday',
                    slots: ['10:00 AM – 1:00 PM', '7:00 PM – 11:00 PM'],
                    note: 'Morning & Evening Windows',
                    delay: 0.3,
                  },
                ].map((col) => (
                  <motion.div
                    key={col.day}
                    animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 24 }}
                    whileHover={{ y: -4, borderColor: 'rgba(235, 208, 130, 0.55)', backgroundColor: 'rgba(235, 208, 130, 0.06)' }}
                    transition={{ duration: 0.32, delay: col.delay }}
                    style={{
                      padding: '1.3rem',
                      borderRadius: '16px',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, fontSize: '1.25rem', color: '#ebd082' }}>{col.day}</h3>
                      <span style={{ fontSize: '0.76rem', color: 'rgba(244, 239, 230, 0.6)' }}>{col.note}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.2rem' }}>
                      {col.slots.map((slot) => (
                        <strong key={slot} style={{ color: '#fff', fontSize: '0.96rem', fontWeight: 600 }}>
                          {slot}
                        </strong>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Compact Inline Tuition Strip */}
              <motion.div
                animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 20 }}
                transition={{ duration: 0.45, delay: 0.34 }}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                  padding: '0.95rem 1.25rem',
                  borderRadius: '14px',
                  border: '1px solid rgba(235, 208, 130, 0.24)',
                  background: 'rgba(0, 0, 0, 0.28)',
                  fontSize: '0.86rem',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', color: 'rgba(244, 239, 230, 0.85)' }}>
                  <span>Online <strong style={{ color: '#ebd082' }}>₹900/mo</strong></span>
                  <span>Home Tuition <strong style={{ color: '#ebd082' }}>₹1,300/mo</strong></span>
                  <span>Home Visit <strong style={{ color: '#ebd082' }}>₹1,500/mo</strong></span>
                  <span>Admission <strong style={{ color: '#fff' }}>₹1,000 one-time</strong></span>
                </div>
                <Link to="/feepayment" style={{ color: '#ebd082', fontWeight: 700, whiteSpace: 'nowrap' }}>
                  Pay monthly tuition &rarr;
                </Link>
              </motion.div>
            </div>

            {/* Footer Directory */}
            <motion.div
              animate={{ opacity: innerRevealed ? 1 : 0, y: innerRevealed ? 0 : 18 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="container"
              style={{
                maxWidth: '1120px',
                width: '100%',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                paddingTop: '1rem',
                marginTop: '1rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.85rem',
                fontSize: '0.82rem',
                color: 'rgba(244, 239, 230, 0.65)',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem' }}>
                <Link to="/about">About</Link>
                <Link to="/classes">Classes</Link>
                <Link to="/curriculum">Curriculum</Link>
                <Link to="/fees">Fees</Link>
                <Link to="/faq">FAQ</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/terms">Terms</Link>
                <Link to="/privacypolicy">Privacy</Link>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap' }}>
                <a
                  href="tel:+919330689143"
                  className="hover-underline"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(244, 239, 230, 0.82)' }}
                >
                  <Phone size={13} color="#ebd082" />
                  <span>+91 93306 89143</span>
                </a>
                <LocationIndicator label="Bengaluru, India" showOnline />
              </div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
