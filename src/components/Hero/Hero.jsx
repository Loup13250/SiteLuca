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
  const intervalRef = useRef(null); // Référence pour stocker l'intervalle
  
  const slides = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8
  ];

  // Fonction pour démarrer/redémarrer le minuteur
  const startTimer = useCallback(() => {
    // Nettoyer l'ancien intervalle s'il existe
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    // Créer un nouvel intervalle
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
  }, [slides.length]);

  // Fonction pour passer à la diapositive suivante
  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
    startTimer(); // Redémarrer le minuteur
  }, [slides.length, startTimer]);

  // Fonction pour passer à la diapositive précédente
  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    startTimer(); // Redémarrer le minuteur
  }, [slides.length, startTimer]);

  // Fonction pour aller à une diapositive spécifique
  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
    startTimer(); // Redémarrer le minuteur
  }, [startTimer]);

  // Démarrer le minuteur au chargement du composant
  useEffect(() => {
    startTimer();
    
    // Nettoyer l'intervalle lorsque le composant est démonté
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startTimer]);

  return (
    <section id="hero" className={styles.heroSection}>
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`${styles.carouselSlide} ${index === currentSlide ? styles.active : ''}`}
          style={{ backgroundImage: `url(${slide})` }}
        ></div>
      ))}
      
      <div className={styles.carouselOverlay}></div>
      
      <div className={styles.carouselContent}>
        <h1 className={styles.title}>Luca Ferrigno</h1>
        <p className={styles.subtitle}>Photographe professionnel capturant vos plus beaux moments avec style et émotion</p>
        <div className={styles.buttonGroup}>
          <Link to="portfolio" smooth={true} duration={500} offset={-80} className={styles.primaryButton}>
            Découvrir mon travail
          </Link>
          <Link to="contact" smooth={true} duration={500} offset={-80} className={styles.secondaryButton}>
            Me contacter
          </Link>
        </div>
      </div>
      
      <div className={styles.carouselArrow} onClick={prevSlide}>
        <svg xmlns="http://www.w3.org/2000/svg" className={styles.arrowIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </div>
      <div className={`${styles.carouselArrow} ${styles.next}`} onClick={nextSlide}>
        <svg xmlns="http://www.w3.org/2000/svg" className={styles.arrowIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </div>
      
      <div className={styles.carouselIndicators}>
        {slides.map((_, index) => (
          <div 
            key={index}
            className={`${styles.carouselIndicator} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => goToSlide(index)}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;