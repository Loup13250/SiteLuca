import React, { useState, useEffect, useCallback, useRef } from 'react';
import styles from './Services.module.scss';
import { servicesData } from '../../data/servicesGalleries';
import useSwipe from '../../hooks/useSwipe';

const Services = () => {
  const [activeService, setActiveService] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const openerRef = useRef(null);

  const isOpen = activeService !== null;
  const currentPhotos = activeService?.photos || [];
  const totalPhotos = currentPhotos.length;
  const currentPhoto = totalPhotos > 0 ? currentPhotos[slideIndex] : null;

  const openGallery = (service, evt) => {
    openerRef.current = evt?.currentTarget || null;
    setActiveService(service);
    setSlideIndex(0);
  };

  const closeGallery = useCallback(() => {
    setActiveService(null);
    setSlideIndex(0);
    openerRef.current?.focus();
  }, []);

  const nextSlide = useCallback(() => {
    if (!totalPhotos) return;
    setSlideIndex((i) => (i + 1) % totalPhotos);
  }, [totalPhotos]);

  const prevSlide = useCallback(() => {
    if (!totalPhotos) return;
    setSlideIndex((i) => (i - 1 + totalPhotos) % totalPhotos);
  }, [totalPhotos]);

  const swipe = useSwipe({ onSwipeLeft: nextSlide, onSwipeRight: prevSlide });

  // Verrouillage du scroll et gestion du focus
  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Préchargement de l'image suivante et précédente
  useEffect(() => {
    if (!isOpen || !totalPhotos) return;
    [1, -1].forEach((delta) => {
      const idx = (slideIndex + delta + totalPhotos) % totalPhotos;
      const img = new Image();
      img.src = currentPhotos[idx].src;
    });
  }, [isOpen, slideIndex, currentPhotos, totalPhotos]);

  // Clavier dans la visionneuse
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeGallery();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    } else if (e.key === 'Tab') {
      if (!dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll('button:not([disabled]), a[href]');
      if (!focusables.length) return;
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

  return (
    <section id="services" className={`section ${styles.servicesSection}`} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Prestations</span>
          <h2 id="services-title" className="section-title">
            Des prestations pour chaque occasion
          </h2>
          <p className="section-subtitle">
            Cliquez sur une prestation pour découvrir sa galerie photos dédiée (mariages, séances famille, événements et immobilier).
          </p>
        </div>

        <ul className={styles.servicesGrid}>
          {servicesData.map((service) => (
            <li key={service.id}>
              <article
                className={styles.serviceCard}
                onClick={(e) => openGallery(service, e)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openGallery(service, e);
                  }
                }}
                aria-haspopup="dialog"
                aria-label={`Ouvrir la galerie ${service.title} (${service.photos.length} photos)`}
              >
                <div className={styles.imageContainer}>
                  <img
                    src={service.coverImage}
                    alt={service.alt}
                    className={styles.serviceImage}
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className={styles.galleryBadge}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>{service.photos.length} photos</span>
                  </div>
                  <div className={styles.hoverOverlay} aria-hidden="true">
                    <span>Explorer la galerie</span>
                  </div>
                </div>

                <div className={styles.serviceContent}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceSubtitle}>{service.subtitle}</p>
                  <p className={styles.serviceDescription}>{service.description}</p>

                  <div className={styles.cardActions}>
                    <span className={styles.exploreLink}>
                      <span>Voir les photos</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>

                    <a
                      href="#contact"
                      className={styles.devisLink}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Demander un devis pour : ${service.title}`}
                    >
                      Devis
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      {/* Modal Carrousel Dédié à la Prestation */}
      {isOpen && activeService && currentPhoto && (
        <div
          className={styles.modalOverlay}
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label={`Galerie photos : ${activeService.title}`}
          ref={dialogRef}
          onKeyDown={handleKeyDown}
          {...swipe}
        >
          <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()} {...swipe}>
            {/* Header du modal */}
            <div className={styles.modalHeader}>
              <div className={styles.modalHeaderInfo}>
                <span className={styles.modalCategoryBadge}>{activeService.title}</span>
                <span className={styles.modalCounter}>
                  Photo {slideIndex + 1} / {totalPhotos}
                </span>
              </div>

              <button
                type="button"
                ref={closeBtnRef}
                className={styles.closeBtn}
                onClick={closeGallery}
                aria-label="Fermer la galerie"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Boutons de navigation */}
            <button
              type="button"
              className={`${styles.navBtn} ${styles.prevBtn}`}
              onClick={prevSlide}
              aria-label="Photo précédente"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Cadre de l'image affichée */}
            <div className={styles.imageStage}>
              <img
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className={styles.stageImage}
                draggable="false"
              />
            </div>

            <button
              type="button"
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={nextSlide}
              aria-label="Photo suivante"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Légende et CTA devis */}
            <div className={styles.modalFooter}>
              <div className={styles.captionBlock}>
                <p className={styles.captionTitle}>{currentPhoto.title}</p>
                <p className={styles.swipeHint} aria-hidden="true">
                  Glissez avec le doigt pour faire défiler les photos
                </p>
              </div>

              <a
                href="#contact"
                className="btn-magazine-primary"
                onClick={closeGallery}
              >
                <span>Demander un devis ({activeService.title})</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;