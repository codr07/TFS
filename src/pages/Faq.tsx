import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SITE_FAQS } from '../data/siteContent';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [category, setCategory] = useState<'All' | 'Getting Started' | 'Curriculum' | 'Logistics'>('All');

  const filteredFaqs = category === 'All' ? SITE_FAQS : SITE_FAQS.filter((f) => f.category === category);

  return (
    <div style={{ paddingTop: '8rem', paddingBottom: '8rem' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', maxWidth: '900px' }}>
        <div className="text-center">
          <h1>Frequently Asked</h1>
          <p style={{ fontSize: '1.15rem', maxWidth: '640px', margin: '0 auto', color: 'var(--text-secondary)' }}>
            Answers about beginner readiness, instrument tracks, Bengaluru in-person sessions, and online classes.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
          {(['All', 'Getting Started', 'Curriculum', 'Logistics'] as const).map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => {
                setCategory(cat);
                setOpenIndex(0);
              }}
              style={{
                padding: '0.5rem 1.05rem',
                borderRadius: '999px',
                border: category === cat ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.14)',
                background: category === cat ? 'rgba(212,175,55,0.16)' : 'rgba(255,255,255,0.03)',
                color: category === cat ? 'var(--gold)' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                style={{
                  padding: '1.25rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: 'transparent',
                    border: 0,
                    padding: 0,
                    color: '#fff',
                    cursor: 'pointer',
                    textAlign: 'left',
                    font: 'inherit',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.08rem', fontWeight: 600 }}>
                    <HelpCircle size={18} color="var(--gold)" style={{ flexShrink: 0 }} />
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={18}
                    color="var(--gold)"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p style={{ margin: '0.85rem 0 0 2.05rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', paddingTop: '1rem' }}>
          <div>
            <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.35rem', color: '#fff' }}>Still have questions?</h3>
            <p style={{ margin: 0 }}>Contact us directly or submit an admission application.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Link to="/contact" className="portal-btn-secondary">Contact us</Link>
            <Link to="/admissionform" className="admin-save" style={{ margin: 0 }}>
              Apply for admission
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
