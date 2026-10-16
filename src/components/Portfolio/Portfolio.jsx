import React, { useState, useEffect, useCallback } from 'react';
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

const portfolioItems = [
  {
    id: 1,
    title: "Propriété de Caractère",
    category: "Immobilier",
    image: p1,
    alt: "Photographie professionnelle d'une villa de prestige en extérieur"
  },
  {
    id: 2,
    title: "Échappée en Mer",
    category: "Paysage",
    image: p2,
    alt: "Sortie en mer et reflets dorés sur l'eau"
  },
  {
    id: 3,
    title: "Descente Alpine",
    category: "Sport",
    image: p3,
    alt: "Skieur en action dans la poudreuse des Alpes"
  },
  {
    id: 4,
    title: "Périple Toscan",
    category: "Voyage",
    image: p4,
    alt: "Cycliste sur les routes pittoresques d'Italie"
  },
  {
    id: 5,
    title: "Intensité au Terrain",
    category: "Sport",
    image: p5,
    alt: "Joueur de basketball capturé en plein saut"
  },
  {
    id: 6,
    title: "Nuit de Fête & Lumières",
    category: "Événement",
    image: p6,
    alt: "Grande roue illuminée lors d'une fête foraine nocturne"
  },
  {
    id: 7,
    title: "Live & Énergie Scénique",
    category: "Musique",
    image: p7,
    alt: "Scène de concert avec projecteurs et ambiance électrisante"
  },
  {
    id: 8,
    title: "Art de la Table en Provence",
    category: "Gastronomie",
    image: p8,
    alt: "Apéritif convivial et gastronomie sous les oliviers"
  },
  {
    id: 9,
    title: "Set Électro & Soirée",
    category: "Musique",
    image: p9,
    alt: "DJ professionnel mixant lors d'un événement exclusif"
  }
];

const categories = ["Tous", "Événement", "Musique", "Sport", "Immobilier", "Voyage", "Paysage"];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  const filteredItems = activeCategory === "Tous" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleImageLoaded = (id) => {
    setLoadedImages(prev => ({ ...prev, [id]: true }));
  };

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const nextLightboxImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  const prevLightboxImage = useCallback(() => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightboxImage();
      if (e.key === 'ArrowLeft') prevLightboxImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextLightboxImage, prevLightboxImage]);

  return (
    <section id="portfolio" className={`section ${styles.portfolioSection}`} aria-label="Galerie Portfolio">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Galerie & Réalisations</span>
          <h2 className="section-title">Instants Choisis</h2>
          <p className="section-subtitle">
            Une sélection de reportages et de commandes artistiques. 
            Cliquez sur un cliché pour l'observer en haute résolution.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filterTabs} role="tablist" aria-label="Filtrer les photos par catégorie">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`${styles.filterButton} ${activeCategory === cat ? styles.activeFilter : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className={styles.galleryGrid}>
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.galleryItem} ${loadedImages[item.id] ? styles.loaded : ''}`}
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              aria-label={`Agrandir la photo : ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(index);
                }
              }}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className={styles.galleryImage}
                  loading="lazy"
                  onLoad={() => handleImageLoaded(item.id)}
                />
                <div className={styles.zoomPrompt}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </div>
              </div>

              <div className={styles.galleryOverlay}>
                <span className={styles.galleryCategory}>{item.category}</span>
                <h3 className={styles.galleryTitle}>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className={styles.buttonContainer}>
          <a
            href="https://www.instagram.com/lf.photographe/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magazine-primary"
          >
            <span>Explorer le flux Instagram @lf.photographe</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          className={styles.lightboxOverlay} 
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Agrandissement de l'image"
        >
          <div className={styles.lightboxContainer} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.lightboxCloseBtn}
              onClick={closeLightbox}
              aria-label="Fermer la visionneuse"
            >
              ✕
            </button>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxPrev}`}
              onClick={prevLightboxImage}
              aria-label="Image précédente"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className={styles.lightboxImageWrap}>
              <img
                src={filteredItems[lightboxIndex].image}
                alt={filteredItems[lightboxIndex].alt}
                className={styles.lightboxImage}
              />
            </div>

            <button
              type="button"
              className={`${styles.lightboxNavBtn} ${styles.lightboxNext}`}
              onClick={nextLightboxImage}
              aria-label="Image suivante"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className={styles.lightboxCaption}>
              <div className={styles.captionInfo}>
                <span className={styles.captionCategory}>{filteredItems[lightboxIndex].category}</span>
                <h4 className={styles.captionTitle}>{filteredItems[lightboxIndex].title}</h4>
              </div>
              <div className={styles.captionCounter}>
                {lightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;