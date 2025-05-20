import React from 'react';
import styles from './Testimonials.module.scss';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "\"Luca a photographié notre mariage et nous sommes absolument ravis du résultat. Il a su capturer tous les moments importants avec une sensibilité remarquable.\"",
      name: "Marie & Pierre Dupont",
      role: "Mariage à Velaux"
    },
    {
      id: 2,
      text: "\"Professionnel et créatif, Luca a su mettre en valeur notre appartement pour la vente. Les photos ont fait toute la différence dans notre annonce immobilière.\"",
      name: "Laurent Martin",
      role: "Photographie immobilière"
    },
    {
      id: 3,
      text: "\"Notre séance photo en famille a été un moment magique. Luca a su mettre à l'aise nos enfants et capturer des expressions naturelles. Un souvenir précieux pour nous.\"",
      name: "Famille Bernard",
      role: "Photos de famille"
    }
  ];

  const renderStars = () => {
    return (
      <div className={styles.stars} role="img" aria-label="Évaluation de 5 étoiles">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            className={styles.star}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <title>Étoile</title>
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className={styles.testimonialsSection} aria-labelledby="testimonials-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="testimonials-title" className={styles.title}>Ce que disent mes clients</h2>
          <p className={styles.subtitle}>Découvrez les témoignages de personnes satisfaites par mon travail.</p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className={styles.testimonialCard} role="article" aria-labelledby={`testimonial-${testimonial.id}-name`}>
              <div className={styles.testimonialHeader}>
                {renderStars()}
              </div>
              <p className={styles.testimonialText}>"{testimonial.text}"</p>
              <div className={styles.testimonialFooter}>
                <div className={styles.testimonialAvatar} role="img" aria-label="Icône utilisateur">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.avatarIcon}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <title>Icône de profil</title>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h4 id={`testimonial-${testimonial.id}-name`} className={styles.testimonialName}>{testimonial.name}</h4>
                  <p className={styles.testimonialRole}>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
