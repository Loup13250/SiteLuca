import React, { useState, useEffect, useCallback, useRef } from 'react';
import styles from './Portfolio.module.scss';
import useSwipe from '../../hooks/useSwipe';

import p1 from '../../assets/images/portfolio/p1.webp';
import p2 from '../../assets/images/portfolio/p2.webp';
import p3 from '../../assets/images/portfolio/p3.webp';
import p4 from '../../assets/images/portfolio/p4.webp';
import p5 from '../../assets/images/portfolio/p5.webp';
import p6 from '../../assets/images/portfolio/p6.webp';
import p7 from '../../assets/images/portfolio/p7.webp';
import p8 from '../../assets/images/portfolio/p8.webp';
import p9 from '../../assets/images/portfolio/p9.webp';
import p1s from '../../assets/images/portfolio/p1-sm.webp';
import p2s from '../../assets/images/portfolio/p2-sm.webp';
import p3s from '../../assets/images/portfolio/p3-sm.webp';
import p4s from '../../assets/images/portfolio/p4-sm.webp';
import p5s from '../../assets/images/portfolio/p5-sm.webp';
import p6s from '../../assets/images/portfolio/p6-sm.webp';
import p7s from '../../assets/images/portfolio/p7-sm.webp';
import p8s from '../../assets/images/portfolio/p8-sm.webp';
import p9s from '../../assets/images/portfolio/p9-sm.webp';

// Titres et catégories d'origine ; textes alternatifs vérifiés image par image.
const portfolioItems = [
  {
    id: 1,
    title: 'Maison à vendre',
    category: 'Immobilier',
    full: p1,
    small: p1s,
    w: 1080,
    h: 720,
    alt: "Maison contemporaine avec piscine à débordement, photographiée pour une annonce immobilière",
  },
  {
    id: 2,
    title: 'Sortie en mer',
    category: 'Paysage',
    full: p2,
    small: p2s,
    w: 1080,
    h: 800,
    alt: 'Jeune homme réalisant un saut périlleux dans une eau turquoise lors d’une sortie en mer, près d’un paddle',
  },
  {
    id: 3,
    title: 'Journée ski',
    category: 'Sport',
    full: p3,
    small: p3s,
    w: 1080,
    h: 720,
    alt: 'Skieur en combinaison orange dans la poudreuse, soleil en contre-jour et télésiège au-dessus de la piste',
  },
  {
    id: 4,
    title: 'Vélo Italie',
    category: 'Voyage',
    full: p4,
    small: p4s,
    w: 1080,
    h: 720,
    alt: 'Vieux vélo jaune fleuri devant un mur de pierre dans une ruelle, photo en noir et blanc où seul le vélo reste en couleur',
  },
  {
    id: 5,
    title: 'Basketteur',
    category: 'Sport',
    full: p5,
    small: p5s,
    w: 1080,
    h: 1080,
    alt: 'Jeune joueur de basket en fauteuil roulant tenant un ballon orange, photo en noir et blanc où seul le ballon reste en couleur',
  },
  {
    id: 6,
    title: 'Grande roue',
    category: 'Événement',
    full: p6,
    small: p6s,
    w: 1080,
    h: 800,
    alt: 'Grande roue découpée dans un ciel orangé de coucher de soleil, au-dessus d’une route et de voitures',
  },
  {
    id: 7,
    title: 'Concert',
    category: 'Musique',
    full: p7,
    small: p7s,
    w: 1080,
    h: 720,
    alt: 'Deux musiciens, guitare à la main, chantant sur scène dans la lumière des projecteurs',
  },
  {
    id: 8,
    title: 'Apéritif',
    category: 'Gastronomie',
    full: p8,
    small: p8s,
    w: 1080,
    h: 720,
    alt: 'Deux verres de rosé qui trinquent au bord d’une piscine, devant une planche de charcuterie et de fromage',
  },
  {
    id: 9,
    title: 'DJ',
    category: 'Musique',
    full: p9,
    small: p9s,
    w: 1080,
    h: 720,
    alt: 'Ordinateur portable et table de mixage d’un DJ dans une salle aux lumières roses',
  },
];

const categories = ['Tous', ...Array.from(new Set(portfolioItems.map((i) => i.category)))];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [mobileIndex, setMobileIndex] = useState(0);

  const gridRef = useRef(null);
  const openerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);

  const filteredItems =
    activeCategory === 'Tous' ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory);
  const count = filteredItems.length;
  const isOpen = lightboxIndex !== null;
  const current = isOpen ? filteredItems[lightboxIndex] : null;

  const changeCategory = (cat) => {
    setActiveCategory(cat);
    setMobileIndex(0);
    gridRef.current?.scrollTo({ left: 0 });
  };

  // Compteur « photo n sur N » du défilement tactile (mobile)
  const handleGridScroll = (e) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0 || count < 2) return;
    setMobileIndex(Math.min(count - 1, Math.round((el.scrollLeft / max) * (count - 1))));
  };

  const openLightbox = (index, evt) => {
    openerRef.current = evt.currentTarget;
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    openerRef.current?.focus();
  }, []);

  const showNext = useCallback(() => setLightboxIndex((i) => (i === null ? i : (i + 1) % count)), [count]);
  const showPrev = useCallback(() => setLightboxIndex((i) => (i === null ? i : (i - 1 + count) % count)), [count]);

  const swipe = useSwipe({ onSwipeLeft: showNext, onSwipeRight: showPrev });

  // Verrouillage du défilement + focus dans la visionneuse
  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Préchargement des photos voisines pour un défilement instantané
  useEffect(() => {
    if (!isOpen) return;
    [1, -1].forEach((delta) => {
      const img = new Image();
      img.src = filteredItems[(lightboxIndex + delta + count) % count].full;
    });
  }, [isOpen, lightboxIndex, filteredItems, count]);

  const handleDialogKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === 'ArrowRight') {
      showNext();
    } else if (e.key === 'ArrowLeft') {
      showPrev();
    } else if (e.key === 'Tab') {
      const focusables = dialogRef.current.querySelectorAll('button:not([disabled])');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const scrollGallery = (direction) => {
    if (!gridRef.current) return;
    const cardWidth = gridRef.current.clientWidth * 0.82;
    gridRef.current.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className={`section ${styles.portfolioSection}`} aria-labelledby="portfolio-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Portfolio</span>
          <h2 id="portfolio-title" className="section-title">
            Quelques réalisations
          </h2>
          <p className="section-subtitle">
            Une sélection de mes réalisations photographiques. Touchez ou cliquez sur une photo pour
            l’agrandir.
          </p>
        </div>

        <div className={styles.filterTabs} role="group" aria-label="Filtrer les photos par catégorie">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeCategory === cat}
              className={`${styles.filterButton} ${activeCategory === cat ? styles.activeFilter : ''}`}
              onClick={() => changeCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className={styles.galleryGrid} ref={gridRef} onScroll={handleGridScroll} aria-label="Photos du portfolio">
          {filteredItems.map((item, index) => (
            <li key={item.id} className={styles.galleryItem}>
              <button
                type="button"
                className={styles.galleryButton}
                onClick={(e) => openLightbox(index, e)}
                aria-haspopup="dialog"
              >
                <span className={styles.imageWrapper}>
                  <img
                    src={item.full}
                    srcSet={`${item.small} 640w, ${item.full} 1080w`}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"
                    alt={item.alt}
                    className={styles.galleryImage}
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                </span>
                <span className={styles.galleryOverlay}>
                  <span className={styles.galleryCategory}>{item.category}</span>
                  <span className={styles.galleryTitle}>{item.title}</span>
                </span>
                <span className="visually-hidden">Agrandir la photo</span>
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.mobileNavWrap}>
          <button
            type="button"
            className={styles.mobileNavBtn}
            onClick={() => scrollGallery(-1)}
            aria-label="Photo précédente de la galerie"
            disabled={mobileIndex === 0}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <p className={styles.swipeCounter} aria-hidden="true">
            Photo {Math.min(mobileIndex + 1, count)} sur {count} · glissez de droite à gauche
          </p>
          <button
            type="button"
            className={styles.mobileNavBtn}
            onClick={() => scrollGallery(1)}
            aria-label="Photo suivante de la galerie"
            disabled={mobileIndex >= count - 1}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className={styles.buttonContainer}>
          <a
            href="https://www.instagram.com/lf.photographe/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magazine-primary"
          >
            <span>Voir plus de photos sur Instagram</span>
            <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      {isOpen && current && (
        <div
          className={styles.lightboxOverlay}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse photo"
          ref={dialogRef}
          onKeyDown={handleDialogKeyDown}
          {...swipe}
        >
          <div className={styles.lightboxContainer} onClick={(e) => e.stopPropagation()} {...swipe}>
            <button
              type="button"
              ref={closeBtnRef}
              className={styles.lightboxCloseBtn}
              onClick={closeLightbox}
              aria-label="Fermer la visionneuse"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxPrev}`}
              onClick={showPrev}
              aria-label="Photo précédente"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className={styles.lightboxImageWrap}>
              <img
                key={current.id}
                src={current.full}
                alt={current.alt}
                className={styles.lightboxImage}
                draggable="false"
              />
            </div>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxNext}`}
              onClick={showNext}
              aria-label="Photo suivante"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className={styles.lightboxCaption} aria-live="polite">
              <div>
                <span className={styles.captionCategory}>{current.category}</span>
                <p className={styles.captionTitle}>{current.title}</p>
              </div>
              <p className={styles.captionCounter}>
                {lightboxIndex + 1} / {count}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;