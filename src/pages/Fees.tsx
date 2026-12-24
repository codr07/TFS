import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleDollarSign, CreditCard, Home, Music, Phone, Users, Video } from 'lucide-react';
import { SITE_ADDON_DETAILS, SITE_ADD_ONS, SITE_FEE_PLANS } from '../data/siteContent';
import { useLockedSections } from '../hooks/useLockedSections';
import LocationIndicator from '../components/LocationIndicator';

const icons = [Home, Users, Video, Music];

const Fees = () => {
  const { activeSection, revealed } = useLockedSections(4);
  const [calcPlanIdx, setCalcPlanIdx] = useState(2); // Default Online ₹900/mo
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const activePlan = SITE_FEE_PLANS[calcPlanIdx] || SITE_FEE_PLANS[0];
  const addonsTotal = SITE_ADD_ONS.filter((a) => selectedAddons.includes(a.id)).reduce(
    (sum, a) => sum + Number(a.amount),
    0
  );
  const monthlyTotal = Number(activePlan.amount) + addonsTotal;
  const firstMonthTotal = 1000 + monthlyTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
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
        {/* SECTION 0: TUITION PLANS — DEEP OBSIDIAN (#050608) */}
        {activeSection === 0 && (
          <motion.section
            key="fees-plans"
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
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 32 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ fontSize: 'clamp(2.2rem, 5vw, 4.1rem)', lineHeight: 0.98, margin: '0 0 0.65rem', color: '#f6eedc' }}
              >
                Fees and Tuition
              </motion.h1>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ margin: '0 0 1.75rem', maxWidth: '640px', color: 'rgba(246, 238, 220, 0.75)', fontSize: '1rem' }}
              >
                One-time admission registration of <strong style={{ color: '#ebd082' }}>₹1,000</strong> plus your chosen monthly learning format.
              </motion.p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '1rem' }}>
                {SITE_FEE_PLANS.map((fee, index) => {
                  const Icon = icons[index % icons.length] || CircleDollarSign;
                  return (
                    <motion.article
                      key={fee.id}
                      animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 26 }}
                      whileHover={{ y: -4, borderColor: 'rgba(235, 208, 130, 0.55)', backgroundColor: 'rgba(235, 208, 130, 0.06)' }}
                      transition={{ duration: 0.35, delay: 0.16 + index * 0.06 }}
                      style={{
                        padding: '1.45rem',
                        borderRadius: '16px',
                        border: index === 0 ? '1px solid rgba(235, 208, 130, 0.4)' : '1px solid rgba(255, 255, 255, 0.12)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Icon size={22} color="#ebd082" />
                        <span style={{ fontSize: '0.75rem', color: '#ebd082', fontWeight: 600 }}>{fee.category}</span>
                      </div>
                      <h2 style={{ fontSize: '1.25rem', margin: '0.2rem 0 0', color: '#fff' }}>{fee.name}</h2>
                      <div style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ebd082' }}>
                        ₹{Number(fee.amount).toLocaleString('en-IN')}
                        <small style={{ fontSize: '0.82rem', fontWeight: 500, color: 'rgba(246, 238, 220, 0.65)' }}>
                          /{fee.billing_period}
                        </small>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'rgba(246, 238, 220, 0.74)', flex: 1 }}>
                        {fee.description}
                      </p>
                      <Link
                        to="/admissionform"
                        className="tfs-btn-ghost"
                        style={{
                          marginTop: '0.5rem',
                          display: 'inline-flex',
                          justifyContent: 'center',
                          padding: '0.62rem 1.15rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          color: '#fff',
                          fontSize: '0.84rem',
                          fontWeight: 600,
                        }}
                      >
                        Apply with this plan
                      </Link>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 1: INTERACTIVE TUITION ESTIMATOR — WARM CHAMPAGNE IVORY (#f4efe6) */}
        {activeSection === 1 && (
          <motion.section
            key="fees-estimator"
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
                maxWidth: '1120px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: 'clamp(1.75rem, 4vw, 3.5rem)',
                alignItems: 'center',
              }}
            >
              <div>
                <motion.h2
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  style={{ color: '#0b0c10', fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', marginBottom: '0.65rem' }}
                >
                  Calculate your monthly fee
                </motion.h2>
                <motion.p
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  style={{ color: 'rgba(11, 12, 16, 0.74)', marginBottom: '1.35rem', fontSize: '0.98rem', lineHeight: 1.6 }}
                >
                  Select your learning format and optional creative add-ons to see your exact monthly tuition and first-month admission total.
                </motion.p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.25rem' }}>
                  {SITE_FEE_PLANS.map((plan, idx) => (
                    <button
                      type="button"
                      key={plan.id}
                      onClick={() => setCalcPlanIdx(idx)}
                      className="tfs-pill"
                      style={{
                        padding: '0.54rem 1.1rem',
                        border: calcPlanIdx === idx ? '1px solid #0b0c10' : '1px solid rgba(11, 12, 16, 0.22)',
                        background: calcPlanIdx === idx ? '#0b0c10' : 'rgba(11, 12, 16, 0.03)',
                        color: calcPlanIdx === idx ? '#f4efe6' : '#0b0c10',
                        boxShadow: calcPlanIdx === idx ? '0 6px 16px rgba(11, 12, 16, 0.22)' : 'none',
                        cursor: 'pointer',
                        font: 'inherit',
                      }}
                    >
                      {plan.name}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {SITE_ADD_ONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        type="button"
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className="tfs-pill"
                        style={{
                          padding: '0.52rem 1.05rem',
                          border: checked ? '1px solid #8a640e' : '1px solid rgba(11, 12, 16, 0.2)',
                          background: checked ? 'rgba(138, 100, 14, 0.16)' : 'rgba(11, 12, 16, 0.02)',
                          color: '#0b0c10',
                          cursor: 'pointer',
                          font: 'inherit',
                        }}
                      >
                        {checked ? '✓ ' : '+ '}
                        {addon.name} (₹{addon.amount}/mo)
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                style={{
                  padding: '1.65rem',
                  borderRadius: '18px',
                  background: '#0b0c10',
                  color: '#f4efe6',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <strong style={{ color: '#ebd082', fontSize: '0.88rem' }}>Estimated Breakdown</strong>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                  <span>{activePlan.name}</span>
                  <strong>₹{Number(activePlan.amount).toLocaleString('en-IN')} / mo</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem' }}>
                  <span>Add-ons ({selectedAddons.length})</span>
                  <strong>₹{addonsTotal.toLocaleString('en-IN')} / mo</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', paddingBottom: '0.6rem', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                  <span>One-time admission registration</span>
                  <strong>₹1,000</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span>Monthly recurring</span>
                  <strong style={{ color: '#ebd082', fontSize: '1.35rem' }}>₹{monthlyTotal.toLocaleString('en-IN')} / mo</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.9rem', color: 'rgba(244,239,230,0.75)' }}>
                  <span>First month total (with registration)</span>
                  <strong style={{ color: '#fff' }}>₹{firstMonthTotal.toLocaleString('en-IN')}</strong>
                </div>
                <Link
                  to="/admissionform"
                  className="tfs-btn-gold"
                  style={{
                    marginTop: '0.4rem',
                    display: 'inline-flex',
                    justifyContent: 'center',
                    padding: '0.78rem 1.45rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  Apply with this setup
                </Link>
              </motion.div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: ELECTIVE ADD-ONS — DEEP EMERALD (#071411) */}
        {activeSection === 2 && (
          <motion.section
            key="fees-addons"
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
            <div className="container" style={{ maxWidth: '1120px', width: '100%' }}>
              <motion.h2
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ color: '#ebd082', fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', marginBottom: '0.65rem' }}
              >
                Optional Add-on Modules
              </motion.h2>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ color: 'rgba(244, 239, 230, 0.76)', maxWidth: '620px', marginBottom: '2rem', fontSize: '1rem' }}
              >
                Add songwriting or harmony composition coaching to any monthly instrument plan.
              </motion.p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
                {SITE_ADDON_DETAILS.map((addon, idx) => (
                  <motion.div
                    key={addon.id}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 26 }}
                    whileHover={{ y: -4, borderColor: 'rgba(235, 208, 130, 0.55)', backgroundColor: 'rgba(235, 208, 130, 0.06)' }}
                    transition={{ duration: 0.35, delay: 0.16 + idx * 0.08 }}
                    style={{
                      padding: '1.65rem',
                      borderRadius: '18px',
                      border: '1px solid rgba(235, 208, 130, 0.25)',
                      background: 'rgba(255, 255, 255, 0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                      <h3 style={{ margin: 0, fontSize: '1.35rem', color: '#fff' }}>{addon.name}</h3>
                      <strong style={{ color: '#ebd082' }}>+₹{addon.amount} / mo</strong>
                    </div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#ebd082' }}>{addon.tag}</span>
                    <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.55, color: 'rgba(244, 239, 230, 0.78)' }}>
                      {addon.summary}
                    </p>
                    <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.15rem', display: 'grid', gap: '0.3rem', fontSize: '0.84rem', color: 'rgba(244, 239, 230, 0.82)' }}>
                      {addon.modules.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                    <div style={{ marginTop: 'auto', paddingTop: '0.65rem', borderTop: '1px solid rgba(255,255,255,0.08)', fontSize: '0.82rem', color: '#5dd37a' }}>
                      Outcome: {addon.deliverable}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 3: ONLINE FEE PAYMENT & FOOTER — DEEP BURGUNDY (#150b0e) */}
        {activeSection === 3 && (
          <motion.section
            key="fees-payment"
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
                style={{ color: '#f4efe6', fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', marginBottom: '0.75rem' }}
              >
                Already enrolled? Pay monthly tuition online.
              </motion.h2>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ color: 'rgba(244, 239, 230, 0.78)', maxWidth: '620px', marginBottom: '1.75rem', fontSize: '1rem', lineHeight: 1.6 }}
              >
                Sign in on the dedicated Fee Payment page to pre-fill your active plan and record your UPI transaction directly.
              </motion.p>

              <motion.div
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}
              >
                <Link
                  to="/feepayment"
                  className="tfs-btn-gold"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.82rem 1.55rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                >
                  <CreditCard size={17} /> Pay monthly tuition
                </Link>
                <Link to="/admissionform" className="btn tfs-btn-ghost">
                  New student admission
                </Link>
              </motion.div>
            </div>

            <motion.div
              animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
              transition={{ duration: 0.45, delay: 0.26 }}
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
                <Link to="/curriculum">Curriculum</Link>
                <Link to="/schedule">Schedule</Link>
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

export default Fees;
