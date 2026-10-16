import React from 'react';
import styles from './Testimonials.module.scss';

const testimonials = [
  {
    id: 1,
    quote:
      "Luca s’est fondu parmi nos invités avec une discrétion incroyable. En ouvrant la galerie en ligne, on a été bouleversés : il a capté des regards et des moments d’émotion qu’on n’avait même pas vus passer le jour J.",
    author: 'Camille & Antoine',
    context: 'Mariage au domaine',
  },
  {
    id: 2,
    quote:
      "Les enfants couraient partout et refusaient de poser, mais Luca en a fait un jeu. Les clichés dans les herbes hautes sous le soleil couchant sont juste vivants, chaleureux et naturels. Un souvenir précieux pour nous.",
    author: 'Élodie, Thomas & leurs enfants',
    context: 'Séance famille au coucher du soleil',
  },
  {
    id: 3,
    quote:
      "Une grande rigueur pour les photos de notre propriété. Luca a tout de suite cerné comment sublimer les volumes intérieurs et la lumière sur la terrasse. Les photos ont déclenché des demandes dès la publication.",
    author: 'Marc & Sophie D.',
    context: 'Photographie immobilière & villa',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`} aria-labelledby="testimonials-title">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionKicker}>Mots doux &amp; Retours</span>
          <h2 id="testimonials-title" className="section-title">
            Ils m’ont confié leurs souvenirs
          </h2>
          <p className="section-subtitle">
            Quelques mots reçus à la livraison des galeries. L’émotion et la confiance partagées restent ma plus belle récompense.
          </p>
        </div>

        <ul className={styles.testimonialsGrid}>
          {testimonials.map((item) => (
            <li key={item.id} className={styles.cardItem}>
              <figure className={styles.testimonialCard}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>

                <blockquote className={styles.quoteText}>
                  <p>{item.quote}</p>
                </blockquote>

                <figcaption className={styles.cardFooter}>
                  <div className={styles.authorDetails}>
                    <cite className={styles.authorName}>{item.author}</cite>
                    <span className={styles.authorContext}>{item.context}</span>
                  </div>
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
