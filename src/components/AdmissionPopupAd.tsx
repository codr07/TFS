import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { SITE_ADD_ONS, SITE_CURRICULUM_ITEMS } from '../data/siteContent';
import type { AddOn, CurriculumItem } from '../lib/tfsData';

export type AdItem = {
  id: string;
  type: 'curriculum' | 'addon';
  title: string;
  tagline: string;
  badge: string;
  instrument?: string;
  highlights: string[];
  pricingHint: string;
  curriculumParam?: string;
  addonParam?: string;
};

type WidgetSlot = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

const WIDGET_SLOTS: WidgetSlot[] = ['bottom-right', 'top-left', 'bottom-left', 'top-right'];

export const AdmissionPopupAd: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const adList = useMemo<AdItem[]>(() => {
    const items: AdItem[] = [];

    SITE_CURRICULUM_ITEMS.filter((c: CurriculumItem) => c.active !== false).forEach((c: CurriculumItem) => {
      const instLabel =
        c.instrument === 'ukulele_dotara'
          ? 'Ukulele (Dotara)'
          : c.instrument === 'ukulele_standard'
            ? 'Ukulele (Standard)'
            : 'Guitar';

      const cleanTitle = c.title.replace(/\s*\(1\.\s*\+\s*2\.\)/i, ' — Chords & Fingerstyle');

      items.push({
        id: `ad-curr-${c.id}`,
        type: 'curriculum',
        title: `${instLabel} — ${cleanTitle}`,
        tagline: c.description || 'Structured 1-on-1 coaching tailored to your learning goals.',
        badge: c.category ? `${c.category.toUpperCase()} TRACK` : 'ADMISSION OPEN',
        instrument: instLabel,
        highlights: ['Structured 1-on-1 pacing', 'Hands-on practice routines'],
        pricingHint:
          instLabel === 'Ukulele (Dotara)'
            ? 'Home Tuition: ₹1,500/month'
            : 'Online ₹900/mo · Home Tuition ₹1,300/mo',
        curriculumParam: instLabel,
      });
    });

    SITE_ADD_ONS.filter((a: AddOn) => a.active !== false).forEach((a: AddOn) => {
      items.push({
        id: `ad-addon-${a.id}`,
        type: 'addon',
        title: `Add-on: ${a.name}`,
        tagline: a.description || 'Optional creative coaching paired with your monthly tuition.',
        badge: 'ELECTIVE ADD-ON',
        highlights: ['1-on-1 focused coaching', 'Original musical output'],
        pricingHint: `+₹${Number(a.amount).toLocaleString('en-IN')}/${a.billing_period || 'month'}`,
        curriculumParam: 'Guitar',
        addonParam: `${a.name} — ₹${Number(a.amount).toLocaleString('en-IN')}/month`,
      });
    });

    return items;
  }, []);

  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const currentPath = location.pathname.toLowerCase();
  const isBlockedRoute =
    currentPath.includes('/admissionform') ||
    currentPath.includes('/feepayment') ||
    currentPath.includes('/tfscontrol') ||
    currentPath.includes('/tfs-students');

  // Show one widget at a time, rotating content & screen position every 60 seconds
  useEffect(() => {
    if (isBlockedRoute || adList.length === 0) {
      setIsVisible(false);
      return;
    }

    const initialTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 6500);

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % adList.length);
      setIsVisible(true);
    }, 60000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [isBlockedRoute, adList.length]);

  if (isBlockedRoute || adList.length === 0) {
    return null;
  }

  const currentAd = adList[currentIndex % adList.length];
  const slot: WidgetSlot = isMobile
    ? currentIndex % 2 === 0
      ? 'bottom-right'
      : 'top-right'
    : WIDGET_SLOTS[currentIndex % WIDGET_SLOTS.length];

  const slotPositionStyle: React.CSSProperties = (() => {
    switch (slot) {
      case 'bottom-left':
        return { bottom: 'clamp(0.85rem, 2.5vw, 1.4rem)', left: 'clamp(0.85rem, 2.5vw, 1.4rem)' };
      case 'top-right':
        return { top: '5.25rem', right: 'clamp(0.85rem, 2.5vw, 1.4rem)' };
      case 'top-left':
        return { top: '5.25rem', left: 'clamp(0.85rem, 2.5vw, 1.4rem)' };
      case 'bottom-right':
      default:
        return { bottom: 'clamp(0.85rem, 2.5vw, 1.4rem)', right: 'clamp(0.85rem, 2.5vw, 1.4rem)' };
    }
  })();

  const handleApply = () => {
    setIsVisible(false);
    navigate('/admissionform', {
      state: {
        preselectedCurriculum: currentAd.curriculumParam || 'Guitar',
        preselectedAddon: currentAd.addonParam || '',
      },
    });
  };

  return (
    <AnimatePresence>
      {isVisible && currentAd && (
        <motion.aside
          key={`${currentAd.id}-${slot}`}
          initial={{ opacity: 0, y: slot.startsWith('top') ? -20 : 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: slot.startsWith('top') ? -16 : 16, scale: 0.94 }}
          transition={{ type: 'spring', damping: 24, stiffness: 320 }}
          aria-label="Course highlight widget"
          style={{
            position: 'fixed',
            ...slotPositionStyle,
            width: 'min(336px, calc(100vw - 1.7rem))',
            zIndex: 880,
            borderRadius: '20px',
            background: 'linear-gradient(145deg, rgba(16, 19, 27, 0.92) 0%, rgba(8, 10, 14, 0.95) 100%)',
            backdropFilter: 'blur(22px) saturate(165%)',
            WebkitBackdropFilter: 'blur(22px) saturate(165%)',
            border: '1px solid rgba(212, 175, 55, 0.36)',
            boxShadow: '0 18px 48px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
            overflow: 'hidden',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              height: '3px',
              background: 'linear-gradient(90deg, #d4af37, #f5d87e, #28cd41, #d4af37)',
              width: '100%',
            }}
          />

          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close course widget"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>

          <div style={{ padding: '1rem 1.15rem 1.1rem' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '0.22rem 0.68rem',
                borderRadius: '999px',
                background: currentAd.type === 'addon' ? 'rgba(40, 205, 65, 0.14)' : 'rgba(212, 175, 55, 0.14)',
                border: currentAd.type === 'addon' ? '1px solid rgba(40, 205, 65, 0.35)' : '1px solid rgba(212, 175, 55, 0.35)',
                color: currentAd.type === 'addon' ? '#5dd37a' : '#ebd082',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                marginBottom: '0.55rem',
              }}
            >
              {currentAd.badge}
            </span>

            <h4 style={{ margin: '0 0 0.35rem', paddingRight: '1.6rem', color: '#fff', fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.25 }}>
              {currentAd.title}
            </h4>
            <p style={{ margin: '0 0 0.65rem', color: 'rgba(244, 239, 230, 0.72)', fontSize: '0.8rem', lineHeight: 1.45 }}>
              {currentAd.tagline}
            </p>

            <div style={{ display: 'grid', gap: '0.3rem', marginBottom: '0.75rem' }}>
              {currentAd.highlights.map((h) => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', color: '#e3e8ef' }}>
                  <CheckCircle2 size={13} color="#5dd37a" style={{ flexShrink: 0 }} />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.65rem', paddingTop: '0.7rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <strong style={{ color: '#ebd082', fontSize: '0.76rem', lineHeight: 1.35, flex: '1 1 150px' }}>
                {currentAd.pricingHint}
              </strong>
              <button
                type="button"
                onClick={handleApply}
                className="tfs-btn-gold"
                style={{
                  flexShrink: 0,
                  padding: '0.54rem 1.18rem',
                  borderRadius: '999px',
                  border: 0,
                  background: 'linear-gradient(135deg, #f0d788 0%, #d4af37 100%)',
                  color: '#08090c',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  lineHeight: 1.2,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 16px rgba(212, 175, 55, 0.3)',
                }}
              >
                Apply now
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default AdmissionPopupAd;
