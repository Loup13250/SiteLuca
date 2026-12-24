import React, { useState, useEffect, useCallback } from 'react';
import styles from './Hero.module.scss';
import useSwipe from '../../hooks/useSwipe';

import fn7 from '../../assets/images/carousel/n7.webp';
import fn8 from '../../assets/images/carousel/n8.webp';
import fn9 from '../../assets/images/carousel/n9.webp';
import fn10 from '../../assets/images/carousel/n10.webp';
import fn11 from '../../assets/images/carousel/n11.webp';
import fn12 from '../../assets/images/carousel/n12.webp';
import fn13 from '../../assets/images/carousel/n13.webp';
import fn14 from '../../assets/images/carousel/n14.webp';
import fn15 from '../../assets/images/carousel/n15.webp';
import fn16 from '../../assets/images/carousel/n16.webp';
import fn17 from '../../assets/images/carousel/n17.webp';
import fn18 from '../../assets/images/carousel/n18.webp';
import f2 from '../../assets/images/carousel/2.webp';
import f4 from '../../assets/images/carousel/4.webp';
import f5 from '../../assets/images/carousel/5.webp';
import f6 from '../../assets/images/carousel/6.webp';
import f7 from '../../assets/images/carousel/7.webp';
import f8 from '../../assets/images/carousel/8.webp';
import mn7 from '../../assets/images/carousel/n7-sm.webp';
import mn8 from '../../assets/images/carousel/n8-sm.webp';
import mn9 from '../../assets/images/carousel/n9-sm.webp';
import mn10 from '../../assets/images/carousel/n10-sm.webp';
import mn11 from '../../assets/images/carousel/n11-sm.webp';
import mn12 from '../../assets/images/carousel/n12-sm.webp';
import mn13 from '../../assets/images/carousel/n13-sm.webp';
import mn14 from '../../assets/images/carousel/n14-sm.webp';
import mn15 from '../../assets/images/carousel/n15-sm.webp';
import mn16 from '../../assets/images/carousel/n16-sm.webp';
import mn17 from '../../assets/images/carousel/n17-sm.webp';
import mn18 from '../../assets/images/carousel/n18-sm.webp';
import m2 from '../../assets/images/carousel/2-sm.webp';
import m4 from '../../assets/images/carousel/4-sm.webp';
import m5 from '../../assets/images/carousel/5-sm.webp';
import m6 from '../../assets/images/carousel/6-sm.webp';
import m7 from '../../assets/images/carousel/7-sm.webp';
import m8 from '../../assets/images/carousel/8-sm.webp';

// Textes alternatifs décrivant réellement chaque photo (accessibilité + SEO image).
// pos : cadrage horizontal sur téléphone (début → fin). Deux valeurs différentes = lent balayage.
const allSlides = [
  {
    full: fn7,
    pos: [21, 76],
    small: mn7,
    alt: "Deux femmes déguisées en rennes de Noël, bois et chapeaux hauts-de-forme, devant des guirlandes lumineuses dorées",
  },
  {
    full: fn8,
    pos: [25, 82],
    small: mn8,
    alt: "Villa contemporaine avec grande piscine à débordement et terrasse en pierre, sous un ciel bleu",
  },
  {
    full: fn9,
    pos: [47, 47],
    small: mn9,
    alt: "Jeune femme aux bras levés, écharpe « Birthday Girl », entourée d'invités et de fontaines d'étincelles lors d'un anniversaire",
  },
  {
    full: fn10,
    pos: [50, 50],
    small: mn10,
    alt: "DJ en casquette aux platines, entouré de fêtards qui éclairent avec leurs téléphones, devant une enseigne néon rouge",
  },
  {
    full: fn11,
    pos: [46, 46],
    small: mn11,
    alt: "DJ en chapeau et lunettes de soleil derrière ses platines, en plein air dans la neige",
  },
  {
    full: fn12,
    pos: [25, 75],
    small: mn12,
    alt: "Foule de jeunes les bras levés dans des jets de mousse, de nuit, devant la scène",
  },
  {
    full: fn13,
    pos: [9, 73],
    small: mn13,
    alt: "Deux guitaristes sur scène dans la fumée et les lumières rouges d'un concert",
  },
  {
    full: fn14,
    pos: [17, 60],
    small: mn14,
    alt: "Cérémonie de mariage en extérieur : le marié sourit pendant que la mariée tient le coussin des alliances",
  },
  {
    full: fn15,
    pos: [9, 82],
    small: mn15,
    alt: "Cérémonie de mariage à la mairie : les mariés de dos face à la maire qui lit l'acte, en écharpe tricolore",
  },
  {
    full: fn16,
    pos: [50, 50],
    small: mn16,
    alt: "Cérémonie au bord de l'eau : un homme en costume turquoise au micro et une femme en robe violette sous une arche fleurie, devant les invités",
  },
  {
    full: fn17,
    pos: [40, 40],
    small: mn17,
    alt: "Portrait d'un bébé aux yeux bleus et aux cheveux bouclés, avec une tétine et un nœud papillon bleu",
  },
  {
    full: fn18,
    pos: [22, 22],
    small: mn18,
    alt: "Cavalier en costume bleu sur un cheval blanc au galop, lance à la main, devant un public à l'ombre des platanes",
  },
  {
    full: f2,
    pos: [44, 44],
    small: m2,
    alt: "Concert en plein air : un violoniste et une accordéoniste sous une ombrelle rouge, entourés de fleurs lumineuses rouges, devant deux spectateurs assis dans l'herbe",
  },
  {
    full: f4,
    pos: [24, 76],
    small: m4,
    alt: "Villa contemporaine avec piscine et jardin planté d'oliviers sous un ciel bleu",
  },
  {
    full: f5,
    pos: [46, 46],
    small: m5,
    alt: "Gros plan sur des mains ornées de henné, une bague sertie de diamants et un ruban de satin blanc",
  },
  {
    full: f6,
    pos: [14, 86],
    small: m6,
    alt: "Groupe de jeunes riant, bras levés, dans des nuages de poudre colorée lors d'une fête des couleurs",
  },
  {
    full: f7,
    pos: [21, 67],
    small: m7,
    alt: "Passage de la flamme olympique Paris 2024 à Miramas : une grande banderole est déployée devant un public enthousiaste",
  },
  {
    full: f8,
    pos: [55, 55],
    small: m8,
    alt: "Ciel nocturne étoilé traversé par la Voie lactée",
  },
];

// Ordre aléatoire différent à chaque visite
const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const slides = shuffle(allSlides);

const AUTOPLAY_MS = 4000;

const Hero = () => {
  const total = slides.length;
  // On retient aussi la photo qui part : elle garde son zoom pendant le fondu, sans revenir en arrière.
  const [pos, setPos] = useState({ current: 0, previous: null });
  const { current, previous } = pos;
  const setCurrent = useCallback(
    (target) =>
      setPos((p) => {
        const value = typeof target === 'function' ? target(p.current) : target;
        return value === p.current ? p : { current: value, previous: p.current };
      }),
    []
  );
  const [playing, setPlaying] = useState(true); // l'utilisateur peut mettre en pause
  const [hovered, setHovered] = useState(false); // pause temporaire (survol / focus)

  // Respect de « réduire les animations » : pas de défilement automatique.
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || hovered) return undefined;
    const id = setTimeout(() => setCurrent((c) => (c + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [current, playing, hovered, total]);

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [setCurrent, total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [setCurrent, total]);

  const swipe = useSwipe({ onSwipeLeft: next, onSwipeRight: prev });

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  // On ne charge que la diapositive affichée et ses voisines (économie de données sur mobile).
  const shouldLoad = (i) =>
    i === current || i === previous || i === (current + 1) % total || i === (current - 1 + total) % total;

  return (
    <section
      id="hero"
      className={styles.heroSection}
      aria-roledescription="carrousel"
      aria-label="Photographies de Luca Ferrigno"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onKeyDown={handleKeyDown}
      {...swipe}
    >
      <div className={styles.slides} aria-live={playing && !hovered ? 'off' : 'polite'}>
        {slides.map((slide, index) => {
          const active = index === current;
          return (
            <div
              key={index}
              className={`${styles.carouselSlide} ${active ? styles.active : ''} ${index === previous ? styles.leaving : ''}`}
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${index + 1} sur ${total}`}
              aria-hidden={!active}
            >
              {shouldLoad(index) && (
                <img
                  src={slide.full}
                  srcSet={`${slide.small} 900w, ${slide.full} 1920w`}
                  sizes="100vw"
                  alt={slide.alt}
                  className={styles.slideImage}
                  decoding="async"
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  draggable="false"
                  style={{ '--pos-from': `${slide.pos[0]}%`, '--pos-to': `${slide.pos[1]}%` }}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className={styles.carouselOverlay} aria-hidden="true"></div>

      <div className={styles.heroContent}>

        <h1 className={styles.heroTitle}>
          Luca Ferrigno
          <span className={styles.heroTitleAccent}>Photographe de soirées et d’événements</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Basé dans les Bouches-du-Rhône, proche de Salon-de-Provence, je me déplace partout.
        </p>

        <div className={styles.buttonGroup}>
          <a href="#portfolio" className={styles.primaryButton}>
            <span>Découvrir le portfolio</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className={styles.secondaryButton}>
            <span>Me contacter</span>
          </a>
          <a href="/espace" className={styles.secondaryButton}>
            <span>Accéder à ma galerie privée</span>
          </a>
        </div>
      </div>

      <div className={styles.carouselControls}>
        <button type="button" className={`${styles.controlBtn} ${styles.arrowBtn}`} onClick={prev} aria-label="Photo précédente">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          className={styles.controlBtn}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Mettre le défilement en pause' : 'Relancer le défilement'}
        >
          {playing ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
            </svg>
          )}
        </button>

        <p className={styles.slideCounter} aria-hidden="true">
          <span className={styles.currentNum}>{String(current + 1).padStart(2, '0')}</span>
          <span className={styles.counterDivider}>/</span>
          <span className={styles.totalNum}>{String(total).padStart(2, '0')}</span>
        </p>

        <button type="button" className={`${styles.controlBtn} ${styles.arrowBtn}`} onClick={next} aria-label="Photo suivante">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className={styles.indicatorsWrap}>
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`${styles.indicatorBar} ${index === current ? styles.active : ''}`}
            onClick={() => setCurrent(index)}
            aria-label={`Afficher la photo ${index + 1} sur ${total}`}
            aria-current={index === current ? 'true' : undefined}
          />
        ))}
      </div>

      <p className={styles.swipeHint} aria-hidden="true">
        Glissez pour faire défiler
      </p>
    </section>
  );
};

export default Hero;