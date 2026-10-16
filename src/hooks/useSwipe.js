import { useRef, useCallback } from 'react';

/**
 * Détecte un balayage horizontal au doigt (tactile sur mobile).
 * Déclenche onSwipeLeft lors d'un glissement vers la gauche (diapositive suivante)
 * et onSwipeRight lors d'un glissement vers la droite (diapositive précédente).
 */
export default function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 30 }) {
  const start = useRef(null);

  const onTouchStart = useCallback((e) => {
    if (e.touches.length !== 1) {
      start.current = null;
      return;
    }
    const t = e.touches[0];
    start.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  }, []);

  const onTouchEnd = useCallback(
    (e) => {
      if (!start.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.current.x;
      const dy = t.clientY - start.current.y;
      start.current = null;

      // Si le geste horizontal dépasse le seuil et domine l'axe vertical
      if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy) * 0.75) {
        if (dx < 0) {
          onSwipeLeft?.();
        } else {
          onSwipeRight?.();
        }
      }
    },
    [onSwipeLeft, onSwipeRight, threshold]
  );

  const onTouchCancel = useCallback(() => {
    start.current = null;
  }, []);

  return { onTouchStart, onTouchEnd, onTouchCancel };
}

