import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-scroll';
import styles from './Hero.module.scss';
import image1 from '../../assets/images/carousel/1.webp';
import image2 from '../../assets/images/carousel/2.webp';
import image3 from '../../assets/images/carousel/3.webp';
import image4 from '../../assets/images/carousel/4.webp';
import image5 from '../../assets/images/carousel/5.webp';
import image6 from '../../assets/images/carousel/6.webp';
import image7 from '../../assets/images/carousel/7.webp';
import image8 from '../../assets/images/carousel/8.webp';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef(null);
  
  const slides = [
    { src: image1, caption: "Mariages & Émotions" },
    { src: image2, caption: "Lumières de Provence" },
    { src: image3, caption: "Instants en Plein Air" },
    { src: image4, caption: "Voyages & Aventures" },
    { src: image5, caption: "Mouvement & Passion" },
    { src: image6, caption: "Événements Nocturnes" },
    { src: image7, caption: "Scènes & Vibrations" },
    { src: image8, caption: "Convivialité & Partage" }
  ];

  const startTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
  }, [slides.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
    startTimer();
  }, [slides.length, startTimer]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    startTimer();
  }, [slides.length, startTimer]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
    startTimer();
  }, [startTimer]);

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startTimer]);

  return (
    <section id="hero" className={styles.heroSection} aria-label="Accueil et Galerie vedette">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`${styles.carouselSlide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide.src})` }}
          role="img"
          aria-label={slide.caption}
        />
      ))}
      
      <div className={styles.carouselOverlay}></div>
      
      <div className={styles.heroContent}>
        <div className={styles.editorialBadge}>
          <span className={styles.badgePulse}></span>
          <span>Saison 2026/2027 · Réservations Ouvertes · Provence & PACA</span>
        </div>

        <h1 className={styles.heroTitle}>
          L'art de figer l'éphémère <br />
          <span className={styles.heroTitleAccent}>et la lumière naturelle.</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Luca Ferrigno — Photographe d'auteur à Miramas, Istres et Saint-Chamas. 
          Des clichés authentiques, vivants et poétiques pour immortaliser vos plus précieux souvenirs.
        </p>

        <div className={styles.buttonGroup}>
          <Link to="portfolio" smooth={true} duration={600} offset={-80} className={styles.primaryButton}>
            <span>Découvrir le Portfolio</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="contact" smooth={true} duration={600} offset={-80} className={styles.secondaryButton}>
            <span>Réserver une Séance</span>
          </Link>
        </div>
      </div>

      {/* Slide Navigation Controls */}
      <div className={styles.carouselControls}>
        <button 
          type="button" 
          className={styles.controlArrow} 
          onClick={prevSlide}
          aria-label="Image précédente"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className={styles.slideCounter}>
          <span className={styles.currentNum}>{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className={styles.counterDivider}>/</span>
          <span className={styles.totalNum}>{String(slides.length).padStart(2, '0')}</span>
        </div>

        <button 
          type="button" 
          className={styles.controlArrow} 
          onClick={nextSlide}
          aria-label="Image suivante"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Indicators Progress Bar */}
      <div className={styles.indicatorsWrap}>
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`${styles.indicatorBar} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Aller à la diapositive ${index + 1}`}
          />
        ))}
      </div>

      {/* Highlights Bar */}
      <div className={styles.highlightsBar}>
        <div className={styles.highlightItem}>
          <span className={styles.highlightLabel}>Mariages</span>
          <span className={styles.highlightDesc}>Reportages d'exception</span>
        </div>
        <div className={styles.highlightDivider}></div>
        <div className={styles.highlightItem}>
          <span className={styles.highlightLabel}>Portraits</span>
          <span className={styles.highlightDesc}>Famille & Grossesse</span>
        </div>
        <div className={styles.highlightDivider}></div>
        <div className={styles.highlightItem}>
          <span className={styles.highlightLabel}>Événements</span>
          <span className={styles.highlightDesc}>Festivals & Soirées</span>
        </div>
        <div className={styles.highlightDivider}></div>
        <div className={styles.highlightItem}>
          <span className={styles.highlightLabel}>Immobilier</span>
          <span className={styles.highlightDesc}>Mise en valeur haut de gamme</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;