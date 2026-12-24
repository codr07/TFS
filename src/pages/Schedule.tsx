import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Guitar, Mail, MapPin, Phone, Send, User } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SITE_SCHEDULE_ITEMS } from '../data/siteContent';
import { broadcastSync } from '../lib/syncBus';
import { useLockedSections } from '../hooks/useLockedSections';
import LocationIndicator from '../components/LocationIndicator';

const Schedule = () => {
  const { activeSection, revealed, goToSection } = useLockedSections(4);
  const schedule = SITE_SCHEDULE_ITEMS;
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    instrument: 'Guitar',
    format: 'Home Tuition',
    slot: `${schedule[0].day_label} ${schedule[0].time_label}`,
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleBookingSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitStatus('submitting');
    const { error } = await supabase.from('bookings').insert([formState]);
    if (error) {
      setSubmitStatus('error');
    } else {
      setSubmitStatus('success');
      broadcastSync('all', 'insert');
      setFormState({ ...formState, name: '', phone: '', email: '' });
    }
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
        {/* SECTION 0: LIVE BATCH WINDOWS — DEEP OBSIDIAN (#050608) */}
        {activeSection === 0 && (
          <motion.section
            key="sched-windows"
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
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.75rem' }}>
                <div>
                  <motion.h1
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 32 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    style={{ fontSize: 'clamp(2.2rem, 5vw, 4.1rem)', lineHeight: 0.98, margin: '0 0 0.6rem', color: '#f6eedc' }}
                  >
                    Class Schedule
                  </motion.h1>
                  <motion.p
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                    transition={{ duration: 0.45, delay: 0.12 }}
                    style={{ margin: 0, maxWidth: '580px', color: 'rgba(246, 238, 220, 0.75)', fontSize: '1rem' }}
                  >
                    Five weekend learning windows across Friday, Saturday, and Sunday. Select a slot to reserve a trial session.
                  </motion.p>
                </div>

                <motion.button
                  type="button"
                  onClick={() => goToSection(2)}
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                  transition={{ duration: 0.45, delay: 0.16 }}
                  className="tfs-btn-gold"
                  style={{
                    padding: '0.72rem 1.45rem',
                    borderRadius: '999px',
                    border: 0,
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                  }}
                >
                  Book a session
                </motion.button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))', gap: '0.9rem' }}>
                {schedule.map((item, idx) => {
                  const slotVal = `${item.day_label} ${item.time_label}`;
                  const isChosen = formState.slot === slotVal;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFormState((prev) => ({ ...prev, slot: slotVal }));
                        goToSection(2);
                      }}
                      animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                      whileHover={{ y: -4, borderColor: 'rgba(235, 208, 130, 0.6)', backgroundColor: 'rgba(235, 208, 130, 0.08)' }}
                      transition={{ duration: 0.35, delay: 0.16 + idx * 0.05 }}
                      style={{
                        textAlign: 'left',
                        padding: '1.35rem',
                        borderRadius: '16px',
                        border: isChosen ? '1px solid rgba(235, 208, 130, 0.55)' : '1px solid rgba(255, 255, 255, 0.12)',
                        background: isChosen ? 'rgba(235, 208, 130, 0.07)' : 'rgba(255, 255, 255, 0.03)',
                        color: '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                        font: 'inherit',
                      }}
                    >
                      <Clock size={18} color="#ebd082" />
                      <h2 style={{ fontSize: '1.22rem', margin: '0.25rem 0 0', color: '#fff' }}>{item.day_label}</h2>
                      <strong style={{ color: '#ebd082', fontSize: '0.92rem' }}>{item.time_label}</strong>
                      <p style={{ margin: '0.15rem 0', fontSize: '0.86rem', color: 'rgba(246, 238, 220, 0.72)', lineHeight: 1.5 }}>
                        {item.description}
                      </p>
                      {item.format && (
                        <small style={{ color: 'rgba(246, 238, 220, 0.55)', marginTop: 'auto' }}>{item.format}</small>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 1: SCHEDULING DETAILS — WARM CHAMPAGNE IVORY (#f4efe6) */}
        {activeSection === 1 && (
          <motion.section
            key="sched-details"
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
            <div className="container" style={{ maxWidth: '1120px', width: '100%' }}>
              <motion.h2
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                style={{ color: '#0b0c10', fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)', marginBottom: '0.65rem' }}
              >
                Consistent weekly momentum
              </motion.h2>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ color: 'rgba(11, 12, 16, 0.74)', maxWidth: '640px', marginBottom: '2rem', fontSize: '1rem' }}
              >
                Batch windows are built around school and work schedules so your practice habit stays steady every week.
              </motion.p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1.5rem', borderTop: '1px solid rgba(11, 12, 16, 0.15)', paddingTop: '1.75rem' }}>
                {[
                  {
                    title: '1-on-1 Pacing',
                    desc: 'Every slot is dedicated to your personal skill level, whether you are holding your first chord or arranging fingerstyle pieces.',
                  },
                  {
                    title: <LocationIndicator label="Bengaluru & Online" showOnline />,
                    desc: 'Attend in person at the Bengaluru studio, request home visits in Bengaluru, or join live online from anywhere.',
                  },
                  {
                    title: 'Flexible Rescheduling',
                    desc: 'Enrolled students can request Sunday or weekend slot adjustments directly with instructor confirmation.',
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.desc}
                    animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.35, delay: 0.16 + idx * 0.08 }}
                  >
                    <h3 style={{ color: '#0b0c10', fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ margin: 0, fontSize: '0.94rem', color: 'rgba(11, 12, 16, 0.74)', lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* SECTION 2: TRIAL BOOKING FORM — DEEP EMERALD (#071411) */}
        {activeSection === 2 && (
          <motion.section
            key="sched-form"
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
                maxWidth: '1120px',
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: 'clamp(1.5rem, 4vw, 3.5rem)',
                alignItems: 'center',
              }}
            >
              <div>
                <motion.div
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                  transition={{ duration: 0.4, delay: 0.04 }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#ebd082', marginBottom: '0.65rem', fontSize: '0.88rem', fontWeight: 600 }}
                >
                  <Calendar size={18} /> Trial Assessment
                </motion.div>
                <motion.h2
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 30 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  style={{ color: '#fff', fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)', marginBottom: '0.75rem' }}
                >
                  Reserve a session
                </motion.h2>
                <motion.p
                  animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 24 }}
                  transition={{ duration: 0.45, delay: 0.14 }}
                  style={{ color: 'rgba(244, 239, 230, 0.76)', fontSize: '0.96rem', lineHeight: 1.65 }}
                >
                  Pick your preferred weekend window, instrument, and format. Sankha will confirm your slot directly via phone or WhatsApp.
                </motion.p>
              </div>

              <motion.form
                onSubmit={handleBookingSubmit}
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 26 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                style={{
                  display: 'grid',
                  gap: '0.85rem',
                  padding: 'clamp(1.25rem, 3vw, 1.85rem)',
                  borderRadius: '18px',
                  border: '1px solid rgba(235, 208, 130, 0.25)',
                  background: 'rgba(255, 255, 255, 0.03)',
                }}
              >
                <Input icon={User} placeholder="Your full name" value={formState.name} onChange={(value) => setFormState({ ...formState, name: value })} />
                <Input icon={Phone} placeholder="Phone / WhatsApp number" value={formState.phone} onChange={(value) => setFormState({ ...formState, phone: value })} />
                <Input icon={Mail} type="email" placeholder="Email address" value={formState.email} onChange={(value) => setFormState({ ...formState, email: value })} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.85rem' }}>
                  <Select
                    icon={Guitar}
                    value={formState.instrument}
                    options={['Guitar', 'Ukulele (Standard)', 'Ukulele (Dotara)']}
                    onChange={(value) => setFormState({ ...formState, instrument: value })}
                  />
                  <Select
                    icon={MapPin}
                    value={formState.format}
                    options={['Home Tuition', 'Home Visit', 'Online Tuition']}
                    onChange={(value) => setFormState({ ...formState, format: value })}
                  />
                </div>
                <Select
                  icon={Clock}
                  value={formState.slot}
                  options={schedule.map((item) => `${item.day_label} ${item.time_label}`)}
                  onChange={(value) => setFormState({ ...formState, slot: value })}
                />
                <button
                  className="tfs-btn-gold"
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.5rem',
                    borderRadius: '999px',
                    border: 0,
                    background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                    color: '#08090c',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                  }}
                >
                  <Send size={16} />
                  {submitStatus === 'submitting' ? 'Submitting...' : 'Book session'}
                </button>

                {submitStatus === 'success' && (
                  <p style={{ color: '#5dd37a', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, fontSize: '0.88rem' }}>
                    <CheckCircle2 size={16} /> Booking submitted! We will confirm your session shortly.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p style={{ color: '#ff8585', margin: 0, fontSize: '0.88rem' }}>
                    Unable to submit booking right now. Please call +91 9330689143.
                  </p>
                )}
              </motion.form>
            </div>
          </motion.section>
        )}

        {/* SECTION 3: DIRECT ADMISSION & FOOTER DIRECTORY — DEEP BURGUNDY (#150b0e) */}
        {activeSection === 3 && (
          <motion.section
            key="sched-footer"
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
                Ready to lock in your weekly slot?
              </motion.h2>
              <motion.p
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 22 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                style={{ color: 'rgba(244, 239, 230, 0.78)', maxWidth: '600px', marginBottom: '1.75rem', fontSize: '1rem', lineHeight: 1.6 }}
              >
                Complete your admission form online or reach out directly at +91 9330689143 for Bengaluru home visits and studio timings.
              </motion.p>

              <motion.div
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 18 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}
              >
                <Link
                  to="/admissionform"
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
                  Apply for admission
                </Link>
                <Link to="/fees" className="btn tfs-btn-ghost">
                  View tuition plans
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

const Input = ({
  icon: Icon,
  placeholder,
  value,
  onChange,
  type = 'text',
}: {
  icon: typeof User;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) => (
  <div style={{ position: 'relative' }}>
    <Icon size={17} style={{ position: 'absolute', top: '0.9rem', left: '0.95rem', color: 'var(--text-secondary)' }} />
    <input
      required
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      style={{
        width: '100%',
        padding: '0.82rem 0.95rem 0.82rem 2.75rem',
        background: 'rgba(255,255,255,.04)',
        border: '1px solid rgba(255,255,255,.14)',
        borderRadius: '10px',
        color: 'var(--text-primary)',
        font: 'inherit',
        fontSize: '0.92rem',
      }}
    />
  </div>
);

const Select = ({
  icon: Icon,
  value,
  options,
  onChange,
}: {
  icon: typeof User;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) => (
  <div style={{ position: 'relative' }}>
    <Icon size={17} style={{ position: 'absolute', top: '0.9rem', left: '0.95rem', color: 'var(--text-secondary)' }} />
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      style={{
        width: '100%',
        padding: '0.82rem 0.95rem 0.82rem 2.75rem',
        background: 'rgba(255,255,255,.04)',
        border: '1px solid rgba(255,255,255,.14)',
        borderRadius: '10px',
        color: 'var(--text-primary)',
        font: 'inherit',
        fontSize: '0.92rem',
      }}
    >
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </div>
);

export default Schedule;
