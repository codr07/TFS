import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Phone } from 'lucide-react';
import { SITE_ADDON_DETAILS, SITE_INSTRUMENT_PATHWAYS, SITE_PRACTICE_CYCLE } from '../data/siteContent';
import { useLockedSections } from '../hooks/useLockedSections';
import LocationIndicator from '../components/LocationIndicator';

type InstrumentId = 'guitar' | 'ukulele_standard' | 'ukulele_dotara';

const Curriculum = () => {
  const { activeSection, revealed } = useLockedSections(4);
  const [instrument, setInstrument] = useState<InstrumentId>('guitar');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0);
  const [selectedAddonIdx, setSelectedAddonIdx] = useState(0);
  const [selectedCycleIdx, setSelectedCycleIdx] = useState(0);

  const activePathway =
    SITE_INSTRUMENT_PATHWAYS.find((p) => p.id === instrument) || SITE_INSTRUMENT_PATHWAYS[0];
  const currentLevel = activePathway.levels[selectedLevelIdx] || activePathway.levels[0];

  const handleSelectInstrument = (id: InstrumentId) => {
    setInstrument(id);
    setSelectedLevelIdx(0);
  };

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
        {/* SECTION 0: PROFESSIONAL SYLLABUS EXPLORER — DEEP OBSIDIAN (#050608) */}
        {activeSection === 0 && (
          <motion.section
            key="curr-explorer"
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
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: 'clamp(5.5rem, 11vh, 7.25rem) clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 3.5vh, 2.5rem)',
              boxSizing: 'border-box',
              overflowY: 'auto',
            }}
          >
            <div className="container" style={{ maxWidth: '1160px', width: '100%' }}>
              {/* Header + Track Switcher */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1rem',
                  marginBottom: '1.35rem',
                }}
              >
                <div>
                  <motion.h1
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                    transition={{ duration: 0.45, delay: 0.04 }}
                    style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.85rem)', lineHeight: 0.98, margin: '0 0 0.45rem', color: '#f6eedc' }}
                  >
                    The TFS Curriculum
                  </motion.h1>
                  <motion.p
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    style={{ margin: 0, color: 'rgba(246, 238, 220, 0.74)', fontSize: '0.95rem' }}
                  >
                    {activePathway.tuning} · {activePathway.formatNote}
                  </motion.p>
                </div>

                {/* Recessed Pill Track Switcher */}
                <motion.div
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                  transition={{ duration: 0.45, delay: 0.14 }}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.25rem',
                    padding: '0.32rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(255, 255, 255, 0.04) 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: 'inset 0 3px 10px rgba(0, 0, 0, 0.78), inset 0 -1px 0 rgba(255, 255, 255, 0.12)',
                  }}
                >
                  {SITE_INSTRUMENT_PATHWAYS.map((p) => {
                    const active = instrument === p.id;
                    return (
                      <button
                        type="button"
                        key={p.id}
                        onClick={() => handleSelectInstrument(p.id)}
                        style={{
                          position: 'relative',
                          padding: '0.5rem 1.1rem',
                          borderRadius: '999px',
                          border: 0,
                          background: 'transparent',
                          color: active ? '#08090c' : 'rgba(255, 255, 255, 0.8)',
                          fontWeight: 600,
                          fontSize: '0.83rem',
                          lineHeight: 1.2,
                          cursor: 'pointer',
                          font: 'inherit',
                          zIndex: 1,
                        }}
                      >
                        {active && (
                          <motion.span
                            layoutId="curr-track-pill"
                            transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                            style={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: '999px',
                              background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                              boxShadow: '0 4px 14px rgba(212, 175, 55, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
                              zIndex: -1,
                            }}
                          />
                        )}
                        {p.label}
                      </button>
                    );
                  })}
                </motion.div>
              </div>

              {/* Split Syllabus View: Level Selector (Left) + Detailed Conservatory Syllabus Card (Right) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: '1.25rem',
                  alignItems: 'stretch',
                  minHeight: '380px',
                }}
              >
                {/* Left Level Selector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {activePathway.levels.map((lvl, idx) => {
                    const isSelected = selectedLevelIdx === idx;
                    return (
                      <motion.button
                        key={`${activePathway.id}-${lvl.levelCode}`}
                        type="button"
                        onClick={() => setSelectedLevelIdx(idx)}
                        onMouseEnter={() => setSelectedLevelIdx(idx)}
                        animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : -22 }}
                        transition={{ duration: 0.35, delay: 0.14 + idx * 0.05 }}
                        style={{
                          position: 'relative',
                          textAlign: 'left',
                          padding: '0.95rem 1.1rem',
                          borderRadius: '14px',
                          border: isSelected
                            ? '1px solid rgba(235, 208, 130, 0.55)'
                            : '1px solid rgba(255, 255, 255, 0.1)',
                          background: isSelected ? 'rgba(235, 208, 130, 0.09)' : 'rgba(255, 255, 255, 0.025)',
                          color: '#fff',
                          cursor: 'pointer',
                          font: 'inherit',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.2rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: '#ebd082', fontWeight: 700 }}>
                          <span>{lvl.levelCode}</span>
                          <span>{lvl.tier}</span>
                        </div>
                        <strong style={{ fontSize: '1.05rem', color: isSelected ? '#fff' : 'rgba(255,255,255,0.82)' }}>
                          {lvl.title}
                        </strong>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Right Detailed Syllabus Panel */}
                <motion.div
                  key={`${activePathway.id}-${currentLevel.levelCode}`}
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                    borderRadius: '18px',
                    border: '1px solid rgba(235, 208, 130, 0.28)',
                    background: 'linear-gradient(145deg, rgba(235, 208, 130, 0.07) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <span className="tfs-pill" style={{ padding: '0.28rem 0.8rem', fontSize: '0.74rem', background: 'rgba(235, 208, 130, 0.14)', border: '1px solid rgba(235, 208, 130, 0.35)', color: '#ebd082' }}>
                      {currentLevel.levelCode} · {currentLevel.tier}
                    </span>
                    <Link
                      to={`/admissionform?curriculum=${encodeURIComponent(activePathway.label)}`}
                      className="tfs-btn-gold"
                      style={{
                        padding: '0.45rem 1rem',
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                        color: '#08090c',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                      }}
                    >
                      Enroll in {activePathway.label}
                    </Link>
                  </div>

                  <div>
                    <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.35rem', color: '#fff' }}>{currentLevel.title}</h2>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(246, 238, 220, 0.78)', lineHeight: 1.5 }}>
                      {currentLevel.summary}
                    </p>
                  </div>

                  <div style={{ display: 'grid', gap: '0.4rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.75rem' }}>
                    <strong style={{ fontSize: '0.78rem', color: '#ebd082' }}>Core Techniques &amp; Concepts</strong>
                    {currentLevel.techniques.map((tech) => (
                      <div key={tech} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#f4efe6' }}>
                        <CheckCircle2 size={14} color="#5dd37a" style={{ flexShrink: 0 }} />
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.75rem', marginTop: 'auto', fontSize: '0.82rem' }}>
                    <div>
                      <strong style={{ display: 'block', color: '#ebd082', marginBottom: '0.15rem' }}>Theory &amp; Ear Training</strong>
                      <span style={{ color: 'rgba(246, 238, 220, 0.76)' }}>{currentLevel.theoryFocus}</span>
                    </div>
                    <div>
                      <strong style={{ display: 'block', color: '#5dd37a', marginBottom: '0.15rem' }}>Level Milestone</strong>
                      <span style={{ color: 'rgba(246, 238, 220, 0.76)' }}>{currentLevel.milestone}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 1: BASIC TO ADVANCED ROADMAP ACROSS ALL 3 INSTRUMENTS — WARM CHAMPAGNE IVORY (#f4efe6) */}
        {activeSection === 1 && (
          <motion.section
            key="curr-roadmap"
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
            <div className="container" style={{ maxWidth: '1140px', width: '100%' }}>
              <motion.h2
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ color: '#0b0c10', fontSize: 'clamp(1.85rem, 3.8vw, 3rem)', marginBottom: '0.55rem' }}
              >
                Basic to advanced pathways
              </motion.h2>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ color: 'rgba(11, 12, 16, 0.74)', maxWidth: '660px', marginBottom: '1.65rem', fontSize: '0.98rem' }}
              >
                Compare how Guitar, Standard Ukulele, and Dotara Ukulele progress from foundational technique to performance mastery.
              </motion.p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', borderTop: '1px solid rgba(11, 12, 16, 0.16)', paddingTop: '1.4rem' }}>
                {SITE_INSTRUMENT_PATHWAYS.map((pathway, pIdx) => (
                  <motion.div
                    key={pathway.id}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, delay: 0.15 + pIdx * 0.07 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
                  >
                    <h3 style={{ color: '#0b0c10', fontSize: '1.25rem', margin: 0 }}>{pathway.label}</h3>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8a640e' }}>{pathway.tuning}</span>
                    <div style={{ display: 'grid', gap: '0.55rem', marginTop: '0.25rem' }}>
                      {pathway.levels.map((lvl) => (
                        <div key={lvl.levelCode} style={{ paddingLeft: '0.75rem', borderLeft: '2px solid rgba(138, 100, 14, 0.4)' }}>
                          <strong style={{ display: 'block', fontSize: '0.84rem', color: '#0b0c10' }}>
                            {lvl.tier}: {lvl.title}
                          </strong>
                          <span style={{ fontSize: '0.8rem', color: 'rgba(11, 12, 16, 0.7)' }}>{lvl.milestone}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: REDESIGNED CREATIVE ADD-ON MODULES — DEEP EMERALD (#071411) */}
        {activeSection === 2 && (
          <motion.section
            key="curr-addons"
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
                gap: 'clamp(1.5rem, 4vw, 3.25rem)',
                alignItems: 'center',
              }}
            >
              {/* Left: Heading + Interactive Elective Switcher */}
              <div>
                <motion.h2
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  style={{ color: '#ebd082', fontSize: 'clamp(1.85rem, 3.6vw, 2.9rem)', marginBottom: '0.6rem' }}
                >
                  Creative Add-on Modules
                </motion.h2>
                <motion.p
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  style={{ color: 'rgba(244, 239, 230, 0.75)', marginBottom: '1.5rem', fontSize: '0.96rem', lineHeight: 1.6 }}
                >
                  Optional monthly creative specializations (+₹500/month) designed to take you from playing songs to writing original music.
                </motion.p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {SITE_ADDON_DETAILS.map((addon, idx) => {
                    const active = selectedAddonIdx === idx;
                    return (
                      <motion.button
                        key={addon.id}
                        type="button"
                        onClick={() => setSelectedAddonIdx(idx)}
                        onMouseEnter={() => setSelectedAddonIdx(idx)}
                        animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : -22 }}
                        transition={{ duration: 0.35, delay: 0.14 + idx * 0.08 }}
                        style={{
                          textAlign: 'left',
                          padding: '1.15rem 1.25rem',
                          borderRadius: '16px',
                          border: active ? '1px solid rgba(235, 208, 130, 0.6)' : '1px solid rgba(255, 255, 255, 0.12)',
                          background: active ? 'rgba(235, 208, 130, 0.1)' : 'rgba(255, 255, 255, 0.025)',
                          color: '#fff',
                          cursor: 'pointer',
                          font: 'inherit',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '1rem',
                        }}
                      >
                        <div>
                          <strong style={{ display: 'block', fontSize: '1.18rem', color: '#fff' }}>{addon.name}</strong>
                          <span style={{ fontSize: '0.82rem', color: 'rgba(244, 239, 230, 0.7)' }}>{addon.tag}</span>
                        </div>
                        <span className="tfs-pill" style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem', background: 'rgba(235, 208, 130, 0.14)', border: '1px solid rgba(235, 208, 130, 0.35)', color: '#ebd082' }}>
                          +₹{addon.amount}/mo
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Selected Elective Syllabus Card */}
              {(() => {
                const activeAddon = SITE_ADDON_DETAILS[selectedAddonIdx] || SITE_ADDON_DETAILS[0];
                return (
                  <motion.div
                    key={activeAddon.id}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                    transition={{ duration: 0.35 }}
                    style={{
                      padding: 'clamp(1.35rem, 3vw, 1.9rem)',
                      borderRadius: '20px',
                      border: '1px solid rgba(235, 208, 130, 0.28)',
                      background: 'linear-gradient(145deg, rgba(235, 208, 130, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.9rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <strong style={{ color: '#ebd082', fontSize: '0.82rem' }}>{activeAddon.tag}</strong>
                      <Link
                        to="/admissionform"
                        className="tfs-btn-gold"
                        style={{
                          padding: '0.46rem 1rem',
                          borderRadius: '999px',
                          background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                          color: '#08090c',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                        }}
                      >
                        Add to admission
                      </Link>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.4rem', color: '#fff' }}>{activeAddon.name}</h3>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(244, 239, 230, 0.78)', lineHeight: 1.55 }}>
                      {activeAddon.summary}
                    </p>
                    <div style={{ display: 'grid', gap: '0.45rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.8rem' }}>
                      {activeAddon.modules.map((mod) => (
                        <div key={mod} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: '#f4efe6' }}>
                          <CheckCircle2 size={14} color="#5dd37a" style={{ flexShrink: 0 }} />
                          <span>{mod}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.75rem', fontSize: '0.84rem' }}>
                      <strong style={{ color: '#5dd37a', display: 'block', marginBottom: '0.15rem' }}>Target Outcome</strong>
                      <span style={{ color: 'rgba(244, 239, 230, 0.8)' }}>{activeAddon.deliverable}</span>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          </motion.section>
        )}

        {/* SECTION 3: PROFESSIONAL FIVE-STEP PRACTICE CYCLE & DIRECTORY — DEEP BURGUNDY (#150b0e) */}
        {activeSection === 3 && (
          <motion.section
            key="curr-cycle"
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
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.35rem' }}>
                <div>
                  <motion.h2
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    style={{ color: '#f4efe6', fontSize: 'clamp(1.85rem, 3.6vw, 2.9rem)', margin: '0 0 0.4rem' }}
                  >
                    The practice cycle
                  </motion.h2>
                  <motion.p
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    style={{ color: 'rgba(244, 239, 230, 0.76)', margin: 0, fontSize: '0.96rem' }}
                  >
                    Select any stage to inspect the conservatory learning loop used in every TFS lesson.
                  </motion.p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <Link
                    to={`/admissionform?curriculum=${encodeURIComponent(activePathway.label)}`}
                    className="tfs-btn-gold"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.72rem 1.4rem',
                      borderRadius: '999px',
                      background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                      color: '#08090c',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                    }}
                  >
                    Enroll in {activePathway.label}
                  </Link>
                  <Link to="/fees" className="btn tfs-btn-ghost" style={{ padding: '0.72rem 1.35rem', fontSize: '0.86rem' }}>
                    View tuition plans
                  </Link>
                </div>
              </div>

              {/* 5-Stage Interactive Cycle Selector */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.25rem' }}>
                {SITE_PRACTICE_CYCLE.map((stage, idx) => {
                  const active = selectedCycleIdx === idx;
                  return (
                    <button
                      type="button"
                      key={stage.step}
                      onClick={() => setSelectedCycleIdx(idx)}
                      onMouseEnter={() => setSelectedCycleIdx(idx)}
                      className="tfs-pill"
                      style={{
                        padding: '0.54rem 1.15rem',
                        border: active ? '1px solid #f0d788' : '1px solid rgba(235, 208, 130, 0.28)',
                        background: active
                          ? 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)'
                          : 'rgba(255, 255, 255, 0.04)',
                        color: active ? '#08090c' : '#ebd082',
                        cursor: 'pointer',
                        font: 'inherit',
                      }}
                    >
                      {stage.step} {stage.title}
                    </button>
                  );
                })}
              </div>

              {/* Focused Stage Detail Panel */}
              {(() => {
                const activeStage = SITE_PRACTICE_CYCLE[selectedCycleIdx] || SITE_PRACTICE_CYCLE[0];
                return (
                  <motion.div
                    key={activeStage.step}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      padding: 'clamp(1.25rem, 2.8vw, 1.75rem)',
                      borderRadius: '18px',
                      border: '1px solid rgba(235, 208, 130, 0.28)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: '1.25rem',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <span style={{ color: '#ebd082', fontSize: '0.8rem', fontWeight: 700 }}>{activeStage.cadence}</span>
                      <h3 style={{ color: '#fff', fontSize: '1.5rem', margin: '0.25rem 0 0.35rem' }}>
                        {activeStage.step}. {activeStage.title} — {activeStage.focus}
                      </h3>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.65, color: 'rgba(244, 239, 230, 0.84)' }}>
                      {activeStage.detail}
                    </p>
                  </motion.div>
                );
              })()}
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
                <Link to="/classes">Classes</Link>
                <Link to="/schedule">Schedule</Link>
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

export default Curriculum;
