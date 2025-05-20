import React, { useState } from 'react';
import styles from './Portfolio.module.scss';
import p1 from '../../assets/images/portfolio/p1.webp';
import p2 from '../../assets/images/portfolio/p2.webp';
import p3 from '../../assets/images/portfolio/p3.webp';
import p4 from '../../assets/images/portfolio/p4.webp';
import p5 from '../../assets/images/portfolio/p5.webp';
import p6 from '../../assets/images/portfolio/p6.webp';
import p7 from '../../assets/images/portfolio/p7.webp';
import p8 from '../../assets/images/portfolio/p8.webp';
import p9 from '../../assets/images/portfolio/p9.webp';

const Portfolio = () => {
  // État pour suivre les images chargées
  const [loadedImages, setLoadedImages] = useState({});

  // Fonction pour marquer une image comme chargée
  const handleImageLoaded = (id) => {
    setLoadedImages(prev => ({
      ...prev,
      [id]: true
    }));
  };

  const portfolioItems = [
    {
      id: 1,
      title: "Maison à vendre",
      category: "Immobilier",
      image: p1,
      alt: "Photo professionnelle d'une maison à vendre, prise en extérieur"
    },
    {
      id: 2,
      title: "Sortie en mer",
      category: "Paysage",
      image: p2,
      alt: "Photographie d'une sortie en mer avec un bateau sur l'eau"
    },
    {
      id: 3,
      title: "Journée ski",
      category: "Sport",
      image: p3,
      alt: "Skieur descendant une piste enneigée lors d'une journée de ski"
    },
    {
      id: 4,
      title: "Vélo Italie",
      category: "Voyage",
      image: p4,
      alt: "Cycliste parcourant une route pittoresque en Italie"
    },
    {
      id: 5,
      title: "Basketteur",
      category: "Sport",
      image: p5,
      alt: "Joueur de basket en action sur un terrain"
    },
    {
      id: 6,
      title: "Grande roue",
      category: "Événement",
      image: p6,
      alt: "Grande roue illuminée lors d'une fête foraine"
    },
    {
      id: 7,
      title: "Concert",
      category: "Musique",
      image: p7,
      alt: "Scène de concert avec des musiciens et des lumières colorées"
    },
    {
      id: 8,
      title: "Apéritif",
      category: "Gastronomie",
      image: p8,
      alt: "Table dressée pour un apéritif convivial en extérieur"
    },
    {
      id: 9,
      title: "DJ",
      category: "Musique",
      image: p9,
      alt: "DJ mixant de la musique lors d'une soirée"
    }
  ];

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Portfolio</h2>
          <p className={styles.subtitle}>Une sélection de mes meilleures réalisations photographiques.</p>
        </div>
        
        <div className={styles.galleryGrid}>
          {portfolioItems.map(item => (
            <div 
              key={item.id} 
              className={`${styles.galleryItem} ${loadedImages[item.id] ? styles.loaded : ''}`}
            >
              <div className={styles.imageWrapper}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className={styles.galleryImage}
                  loading="lazy" // Activation du lazy loading natif
                  onLoad={() => handleImageLoaded(item.id)}
                />
              </div>
              <div className={styles.galleryOverlay}>
                <h3 className={styles.galleryTitle}>{item.title}</h3>
                <p className={styles.galleryCategory}>{item.category}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.buttonContainer}>
          <button 
            type="button" 
            className={styles.button} 
            onClick={() => window.open("https://www.instagram.com/lf.photographe/", "_blank")}
          >
            Voir plus de photos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;