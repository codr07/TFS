import { useCallback, useEffect, useRef, useState } from 'react';

export function useLockedSections(totalSections: number, initialRevealed = true) {
  const [activeSection, setActiveSection] = useState(0);
  const [revealed, setRevealed] = useState(initialRevealed);

  const activeSectionRef = useRef(0);
  const isAnimatingRef = useRef(false);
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

  useEffect(() => {
    if (initialRevealed) {
      isAnimatingRef.current = true;
      setRevealed(false);
      schedule(() => setRevealed(true), 80);
      schedule(() => {
        isAnimatingRef.current = false;
      }, 750);
    }
    return () => clearTimers();
  }, [initialRevealed, schedule, clearTimers]);

  const goToSection = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(totalSections - 1, nextIndex));
      if (clamped === activeSectionRef.current || isAnimatingRef.current) return;

      isAnimatingRef.current = true;
      setRevealed(false);

      schedule(() => {
        activeSectionRef.current = clamped;
        setActiveSection(clamped);
        schedule(() => setRevealed(true), 90);
        schedule(() => {
          isAnimatingRef.current = false;
        }, 900);
      }, 480);
    },
    [totalSections, schedule]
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

  return { activeSection, revealed, goToSection };
}
