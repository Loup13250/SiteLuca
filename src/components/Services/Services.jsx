import React from 'react';
import styles from './Services.module.scss';
import s1 from '../../assets/images/services/Evenements.webp';
import s2 from '../../assets/images/services/Famille.webp';
import s3 from '../../assets/images/services/Immobilier.webp';
import s4 from '../../assets/images/services/Mariages.webp';

const services = [
  {
    id: 'famille',
    title: 'Photos de famille',
    description:
      "Immortalisez vos moments précieux en famille avec des portraits authentiques et pleins d'émotions.",
    image: s2,
    alt: 'Séance photo de famille, portrait authentique et émouvant',
  },
  {
    id: 'mariage',
    title: 'Mariages',
    description: 'Capturez chaque moment magique de votre journée spéciale avec élégance et sensibilité.',
    image: s4,
    alt: 'Photographie de mariage, moments magiques et élégants',
  },
  {
    id: 'evenement',
    title: 'Événements',
    description: 'Des reportages dynamiques et vivants pour tous vos événements professionnels ou personnels.',
    image: s1,
    alt: "Reportage photo d'événement, ambiance dynamique et vivante",
  },
  {
    id: 'immobilier',
    title: 'Immobilier',
    description:
      'Mettez en valeur votre bien immobilier avec des photos professionnelles qui attirent l’attention.',
    image: s3,
    alt: "Photographie immobilière professionnelle pour mettre en valeur un bien",
  },
];

const Services = () => {
  return (
    <section id="services" className={`section ${styles.servicesSection}`} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Prestations</span>
          <h2 id="services-title" className="section-title">
            Des prestations pour chaque occasion
          </h2>
          <p className="section-subtitle">
            Découvrez les différentes prestations que je propose pour répondre à tous vos besoins
            photographiques, à Saint-Chamas, Miramas, Istres et dans toute la région.
          </p>
        </div>

        <ul className={styles.servicesGrid}>
          {services.map((service, index) => (
            <li key={service.id}>
              <article className={styles.serviceCard}>
                <div className={styles.imageContainer}>
                  <img
                    src={service.image}
                    alt={service.alt}
                    className={styles.serviceImage}
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className={styles.serviceNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className={styles.serviceContent}>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>{service.description}</p>

                  <a
                    href="#contact"
                    className={styles.cardCta}
                    aria-label={`Demander un devis pour : ${service.title}`}
                  >
                    <span>Demander un devis</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;