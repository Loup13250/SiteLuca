import React from 'react';
import styles from './Testimonials.module.scss';

// ⚠️ À REMPLACER par de vrais avis clients (avec leur accord) avant de considérer le site comme final :
// publier de faux avis est interdit en France (pratique commerciale trompeuse).
const testimonials = [
  {
    id: 1,
    quote:
      "Luca a photographié notre mariage et nous sommes absolument ravis du résultat. Il a su capturer tous les moments importants avec une sensibilité remarquable.",
    name: 'Marie & Pierre',
    context: 'Mariage',
  },
  {
    id: 2,
    quote:
      "Professionnel et créatif, Luca a su mettre en valeur notre appartement pour la vente. Les photos ont fait toute la différence dans notre annonce immobilière.",
    name: 'Laurent M.',
    context: 'Photographie immobilière',
  },
  {
    id: 3,
    quote:
      "Notre séance photo en famille a été un moment magique. Luca a su mettre à l'aise nos enfants et capturer des expressions naturelles. Un souvenir précieux pour nous.",
    name: 'Famille B.',
    context: 'Photos de famille',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`} aria-labelledby="testimonials-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Témoignages</span>
          <h2 id="testimonials-title" className="section-title">
            Ce que disent mes clients
          </h2>
          <p className="section-subtitle">Découvrez les témoignages de personnes satisfaites par mon travail.</p>
        </div>

        <ul className={styles.testimonialsGrid}>
          {testimonials.map((item) => (
            <li key={item.id} className={styles.cardItem}>
              <figure className={styles.testimonialCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.quoteMark} aria-hidden="true">
                    “
                  </span>
                  <span className={styles.cardStars} role="img" aria-label="Note de 5 étoiles sur 5">
                    ★★★★★
                  </span>
                </div>

                <blockquote className={styles.quoteText}>
                  <p>{item.quote}</p>
                </blockquote>

                <figcaption className={styles.cardFooter}>
                  <span className={styles.authorAvatar} aria-hidden="true">
                    {item.name.charAt(0)}
                  </span>
                  <span className={styles.authorDetails}>
                    <span className={styles.authorName}>{item.name}</span>
                    <span className={styles.authorContext}>{item.context}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Testimonials;
