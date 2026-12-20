import React, { useState, useEffect, useRef } from 'react';
import styles from './Library.module.scss';
import { categories } from '../../data/categories';
import useSwipe from '../../hooks/useSwipe';

const STEP = 12;

// Croix dessinée : centrée sur tous les téléphones, contrairement au caractère ✕
const CrossIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" focusable="false">
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

const Library = () => {
  const [category, setCategory] = useState(null);
  const [group, setGroup] = useState(null);
  const [visible, setVisible] = useState(STEP);
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);

  const photos = category ? category.photos.filter((p) => !group || p.group === group) : [];
  const total = photos.length;

  const move = (delta) => setIndex((i) => (i === null ? i : (i + delta + total) % total));
  const swipe = useSwipe({ onSwipeLeft: () => move(1), onSwipeRight: () => move(-1) });

  useEffect(() => {
    if (!category) return undefined;
    if (!dialogRef.current.open) dialogRef.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [category]);

  // Photo ouverte : pas de zoom (pincement ou Ctrl + molette)
  const viewing = index !== null;
  useEffect(() => {
    if (!viewing) return undefined;
    const block = (e) => {
      if (e.type === 'gesturestart' || e.ctrlKey || e.touches?.length > 1) e.preventDefault();
    };
    const events = ['wheel', 'touchmove', 'gesturestart'];
    events.forEach((name) => document.addEventListener(name, block, { passive: false }));
    return () => events.forEach((name) => document.removeEventListener(name, block));
  }, [viewing]);

  const open = (c) => {
    setCategory(c);
    setGroup(null);
    setVisible(STEP);
    setIndex(null);
  };

  const close = () => {
    dialogRef.current?.close();
    setCategory(null);
    setIndex(null);
  };

  const askQuote = () => {
    window.dispatchEvent(new CustomEvent('lf:service', { detail: category.service }));
    close();
    requestAnimationFrame(() => document.getElementById('contact')?.scrollIntoView());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (index !== null) setIndex(null);
      else close();
    } else if (index !== null && e.key === 'ArrowRight') move(1);
    else if (index !== null && e.key === 'ArrowLeft') move(-1);
  };

  return (
    <section id="portfolio" className="section" aria-labelledby="library-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Portfolio</span>
          <h2 id="library-title" className="section-title">Ce que je fais</h2>
          <p className="section-subtitle">Choisissez une catégorie pour voir les photos.</p>
        </div>

        <ul className={styles.covers}>
          {categories.map((c) => (
            <li key={c.id}>
              <button type="button" className={styles.cover} onClick={() => open(c)} aria-haspopup="dialog">
                <img src={c.id === 'soirees' ? c.photos[0].full : c.photos[0].mini} alt="" loading="lazy" decoding="async" />
                <span className={styles.coverTitle}>{c.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {category && (
        <dialog ref={dialogRef} className={styles.dialog} aria-label={category.title} onKeyDown={handleKeyDown} onClose={close}>
          <div className={styles.bar}>
            <h3>{category.title}</h3>
            <button type="button" className={styles.action} onClick={askQuote}>Demander un devis</button>
            <button type="button" className={styles.closeBtn} onClick={close} aria-label="Fermer"><CrossIcon /></button>
          </div>

          {category.groups.length > 0 && (
            <div className={styles.filters}>
              {[null, ...category.groups].map((g) => (
                <button
                  key={g || 'tout'}
                  type="button"
                  aria-pressed={group === g}
                  onClick={() => {
                    setGroup(g);
                    setVisible(STEP);
                  }}
                >
                  {g || 'Tout'}
                </button>
              ))}
            </div>
          )}

          <ul className={styles.thumbs}>
            {photos.slice(0, visible).map((p, i) => (
              <li key={p.full}>
                <button type="button" onClick={() => setIndex(i)} aria-label={`Agrandir la photo ${i + 1}`}>
                  <img src={p.mini} alt={`${category.title}, photo ${i + 1}`} loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>

          {visible < total && (
            <button type="button" className={`btn-magazine-primary ${styles.more}`} onClick={() => setVisible((v) => v + STEP)}>
              Voir plus
            </button>
          )}

          {index !== null && photos[index] && (
            <div className={styles.viewer} {...swipe}>
              <img src={photos[index].full} alt={`${category.title}, photo ${index + 1}`} />
              <button type="button" className={styles.prev} onClick={() => move(-1)} aria-label="Photo précédente">‹</button>
              <button type="button" className={styles.next} onClick={() => move(1)} aria-label="Photo suivante">›</button>
              <button type="button" className={styles.back} onClick={() => setIndex(null)} aria-label="Revenir aux photos"><CrossIcon /></button>
              <p>{index + 1} / {total}</p>
            </div>
          )}
        </dialog>
      )}
    </section>
  );
};

export default Library;
