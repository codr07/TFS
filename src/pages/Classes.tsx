import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Guitar, Music, PenTool, Phone, Target } from 'lucide-react';
import { SITE_CURRICULUM_ITEMS, SITE_FEE_PLANS } from '../data/siteContent';
import { useLockedSections } from '../hooks/useLockedSections';
import LocationIndicator from '../components/LocationIndicator';

const iconMap: Record<string, typeof BookOpen> = {
  book: BookOpen,
  music: Music,
  guitar: Guitar,
  target: Target,
  pen: PenTool,
};

const Classes = () => {
  const { activeSection, revealed, goToSection } = useLockedSections(4);
  const [selectedGuitarIdx, setSelectedGuitarIdx] = useState(0);

  const guitarModules = SITE_CURRICULUM_ITEMS.filter((i) => i.instrument === 'guitar');
  const ukuleleStdModules = SITE_CURRICULUM_ITEMS.filter((i) => i.instrument === 'ukulele_standard');
  const ukuleleDotaraModules = SITE_CURRICULUM_ITEMS.filter((i) => i.instrument === 'ukulele_dotara');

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
        {/* SECTION 0: THREE INSTRUMENT PATHWAYS — DEEP OBSIDIAN (#050608) */}
        {activeSection === 0 && (
          <motion.section
            key="classes-intro"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 0.95, opacity: 0.7 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 0.96, opacity: 0.7 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              height: '100dvh',
              width: '100%',
              background: '#050608',
              color: '#f4efe6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(5rem, 9vh, 6.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 4vh, 2.5rem)',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div className="container" style={{ maxWidth: '1140px', width: '100%' }}>
              <motion.h1
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 34 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{
                  fontSize: 'clamp(2.35rem, 6vw, 4.75rem)',
                  lineHeight: 0.98,
                  marginBottom: '1rem',
                  color: '#f6eedc',
                }}
              >
                Select your instrument.
              </motion.h1>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{
                  fontSize: 'clamp(1rem, 1.8vw, 1.18rem)',
                  maxWidth: '680px',
                  lineHeight: 1.65,
                  color: 'rgba(246, 238, 220, 0.74)',
                  marginBottom: 'clamp(1.75rem, 4vh, 2.75rem)',
                }}
              >
                Every class at The Fretboard Society is taught one-to-one across three focused instrument tracks. Scroll to inspect each pathway in detail.
              </motion.p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1.15rem',
                }}
              >
                {[
                  {
                    title: 'Acoustic Guitar',
                    count: '4 levels',
                    price: 'From ₹900 / month',
                    desc: 'Chords, CAGED neck geometry, fingerstyle independence, and advanced harmony.',
                    targetSection: 1,
                    delay: 0.16,
                  },
                  {
                    title: 'Ukulele (Standard)',
                    count: '4 levels',
                    price: 'From ₹900 / month',
                    desc: 'Bright four-string chord voicings, contemporary strums, and solo fingerpicking.',
                    targetSection: 2,
                    delay: 0.24,
                  },
                  {
                    title: 'Ukulele (Dotara)',
                    count: '2 levels',
                    price: '₹1,500 / month',
                    desc: 'Traditional Indian folk strumming, open drone accompaniment, and Dotara tabs.',
                    targetSection: 2,
                    delay: 0.32,
                  },
                ].map((track) => (
                  <motion.button
                    key={track.title}
                    type="button"
                    onClick={() => goToSection(track.targetSection)}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 28 }}
                    whileHover={{ y: -5, borderColor: 'rgba(235, 208, 130, 0.65)', backgroundColor: 'rgba(235, 208, 130, 0.08)' }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.35, delay: track.delay }}
                    style={{
                      textAlign: 'left',
                      padding: '1.65rem',
                      borderRadius: '18px',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      color: '#fff',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                      font: 'inherit',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#ebd082', fontWeight: 600 }}>
                      <span>{track.count}</span>
                      <span>{track.price}</span>
                    </div>
                    <h2 style={{ fontSize: '1.45rem', margin: '0.2rem 0 0', color: '#fff' }}>{track.title}</h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.58, color: 'rgba(246, 238, 220, 0.74)' }}>
                      {track.desc}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 1: ACOUSTIC GUITAR PATHWAY — WARM CHAMPAGNE IVORY (#f4efe6) */}
        {activeSection === 1 && (
          <motion.section
            key="classes-guitar"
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
                gap: 'clamp(1.75rem, 4vw, 3.75rem)',
                alignItems: 'center',
              }}
            >
              {/* Left: Acoustic Guitar Summary & Focused Module Detail */}
              <div>
                <motion.h2
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  style={{ color: '#0b0c10', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '0.75rem' }}
                >
                  Acoustic Guitar
                </motion.h2>
                <motion.p
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  style={{ color: 'rgba(11, 12, 16, 0.74)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '1.5rem' }}
                >
                  Four progressive levels built around fretboard geometry, clean rhythm, and expressive fingerpicking. Available online (₹900/mo), studio home tuition (₹1,300/mo), and Bengaluru home visits (₹1,500/mo).
                </motion.p>

                {guitarModules[selectedGuitarIdx] && (
                  <motion.div
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
                    transition={{ duration: 0.45, delay: 0.18 }}
                    style={{
                      padding: '1.25rem',
                      borderRadius: '14px',
                      background: 'rgba(11, 12, 16, 0.05)',
                      border: '1px solid rgba(11, 12, 16, 0.12)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    <strong style={{ display: 'block', color: '#8a640e', fontSize: '0.82rem', marginBottom: '0.35rem', textTransform: 'capitalize' }}>
                      {guitarModules[selectedGuitarIdx].category} focus
                    </strong>
                    <h3 style={{ color: '#0b0c10', fontSize: '1.25rem', margin: '0 0 0.4rem' }}>
                      {guitarModules[selectedGuitarIdx].title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(11, 12, 16, 0.75)', lineHeight: 1.58 }}>
                      {guitarModules[selectedGuitarIdx].description}
                    </p>
                  </motion.div>
                )}

                <motion.div
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                  transition={{ duration: 0.45, delay: 0.24 }}
                >
                  <Link
                    to="/admissionform?curriculum=Guitar"
                    className="tfs-btn-gold"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.82rem 1.55rem',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                      color: '#08090c',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    Enroll in Guitar
                  </Link>
                </motion.div>
              </div>

              {/* Right: Interactive Guitar Level List */}
              <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(11, 12, 16, 0.15)' }}>
                {guitarModules.map((item, idx) => {
                  const Icon = iconMap[item.icon_name || 'book'] || BookOpen;
                  const isFocused = selectedGuitarIdx === idx;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedGuitarIdx(idx)}
                      onClick={() => setSelectedGuitarIdx(idx)}
                      animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : 28 }}
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.35, delay: 0.14 + idx * 0.06 }}
                      style={{
                        position: 'relative',
                        textAlign: 'left',
                        width: '100%',
                        background: isFocused ? 'rgba(138, 100, 14, 0.09)' : 'transparent',
                        border: 0,
                        borderBottom: '1px solid rgba(11, 12, 16, 0.15)',
                        padding: '1.05rem 0.9rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        font: 'inherit',
                        borderRadius: '10px',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Icon size={18} color="#8a640e" />
                        <strong style={{ color: '#0b0c10', fontSize: '1.08rem' }}>{item.title}</strong>
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#8a640e', fontWeight: 600, textTransform: 'capitalize' }}>
                        {item.category}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: UKULELE PATHWAYS (STANDARD & DOTARA) — DEEP EMERALD (#071411) */}
        {activeSection === 2 && (
          <motion.section
            key="classes-ukulele"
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
            <div className="container" style={{ maxWidth: '1140px', width: '100%' }}>
              <motion.h2
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ color: '#ebd082', fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', marginBottom: '1.75rem' }}
              >
                Standard Ukulele and Dotara Ukulele
              </motion.h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: 'clamp(1.25rem, 3vw, 2.5rem)',
                }}
              >
                {/* Standard Ukulele */}
                <motion.div
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 28 }}
                  whileHover={{ borderColor: 'rgba(235, 208, 130, 0.45)' }}
                  transition={{ duration: 0.4, delay: 0.14 }}
                  style={{
                    padding: '1.6rem',
                    borderRadius: '18px',
                    border: '1px solid rgba(235, 208, 130, 0.2)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                    <h3 style={{ color: '#fff', fontSize: '1.35rem', margin: 0 }}>Ukulele (Standard)</h3>
                    <span style={{ color: '#ebd082', fontSize: '0.84rem', fontWeight: 600 }}>From ₹900 / mo</span>
                  </div>
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    {ukuleleStdModules.map((m) => (
                      <div key={m.id} style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.55rem' }}>
                        <strong style={{ color: '#f4efe6', fontSize: '0.96rem', display: 'block' }}>{m.title}</strong>
                        <span style={{ fontSize: '0.86rem', color: 'rgba(244,239,230,0.72)' }}>{m.description}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/admissionform?curriculum=Ukulele%20(Standard)"
                    className="tfs-btn-gold"
                    style={{
                      marginTop: 'auto',
                      display: 'inline-flex',
                      justifyContent: 'center',
                      padding: '0.75rem 1.35rem',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                      color: '#08090c',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    Enroll in Standard Ukulele
                  </Link>
                </motion.div>

                {/* Dotara Ukulele */}
                <motion.div
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 28 }}
                  whileHover={{ borderColor: 'rgba(235, 208, 130, 0.45)' }}
                  transition={{ duration: 0.4, delay: 0.22 }}
                  style={{
                    padding: '1.6rem',
                    borderRadius: '18px',
                    border: '1px solid rgba(235, 208, 130, 0.2)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                    <h3 style={{ color: '#fff', fontSize: '1.35rem', margin: 0 }}>Ukulele (Dotara)</h3>
                    <span style={{ color: '#ebd082', fontSize: '0.84rem', fontWeight: 600 }}>₹1,500 / mo</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(235, 208, 130, 0.88)' }}>
                    Bengaluru Home Tuition only (online sessions are not offered for Dotara style).
                  </p>
                  <div style={{ display: 'grid', gap: '0.6rem' }}>
                    {ukuleleDotaraModules.map((m) => (
                      <div key={m.id} style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.55rem' }}>
                        <strong style={{ color: '#f4efe6', fontSize: '0.96rem', display: 'block' }}>{m.title}</strong>
                        <span style={{ fontSize: '0.86rem', color: 'rgba(244,239,230,0.72)' }}>{m.description}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/admissionform?curriculum=Ukulele%20(Dotara)"
                    className="tfs-btn-gold"
                    style={{
                      marginTop: 'auto',
                      display: 'inline-flex',
                      justifyContent: 'center',
                      padding: '0.75rem 1.35rem',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                      color: '#08090c',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    Enroll in Dotara Ukulele
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 3: LEARNING FORMATS & FOOTER — DEEP BURGUNDY (#150b0e) */}
        {activeSection === 3 && (
          <motion.section
            key="classes-formats"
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
            <div className="container" style={{ maxWidth: '1120px', width: '100%', margin: 'auto' }}>
              <motion.h2
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ color: '#f4efe6', fontSize: 'clamp(1.85rem, 3.8vw, 3rem)', marginBottom: '1.5rem' }}
              >
                Choose how you attend
              </motion.h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '1.1rem',
                  marginBottom: '2rem',
                }}
              >
                {SITE_FEE_PLANS.slice(0, 3).map((plan, idx) => (
                  <motion.div
                    key={plan.id}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                    whileHover={{ y: -4, borderColor: 'rgba(235, 208, 130, 0.5)' }}
                    transition={{ duration: 0.35, delay: 0.12 + idx * 0.08 }}
                    style={{
                      padding: '1.35rem',
                      borderRadius: '16px',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      background: 'rgba(255, 255, 255, 0.03)',
                    }}
                  >
                    <strong style={{ color: '#ebd082', fontSize: '0.85rem' }}>₹{plan.amount.toLocaleString('en-IN')} / month</strong>
                    <h3 style={{ color: '#fff', fontSize: '1.25rem', margin: '0.35rem 0 0.5rem' }}>{plan.name}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(244, 239, 230, 0.76)', lineHeight: 1.55 }}>
                      {plan.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}
              >
                <Link
                  to="/admissionform"
                  className="tfs-btn-gold"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '0.82rem 1.45rem',
                    borderRadius: '11px',
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  Apply for admission
                </Link>
                <Link to="/schedule" className="btn tfs-btn-ghost">
                  Book trial session
                </Link>
              </motion.div>
            </div>

            {/* Compact Footer Directory */}
            <motion.div
              animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
              transition={{ duration: 0.45, delay: 0.34 }}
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
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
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

export default Classes;
