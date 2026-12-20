import React, { useState } from 'react';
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
  // Avis recopiés mot pour mot depuis la fiche Google « LF Photographe »
  {
    id: 4,
    quote:
      "Je travaille régulièrement avec Luca Ferrigno.\nIl m’accompagne sur mes soirées et mes prestations DJ, et le résultat est toujours top !\nLuca sait capturer l’ambiance, l’énergie du public et les bons moments sur scène. Les photos comme les vidéos sont de grande qualité, livrées rapidement, et reflètent parfaitement l’esprit de mes événements.\nUn vrai pro, passionné et toujours de bonne humeur!\nJe le recommande à 100 % ! 🎧📸🔥",
    author: 'Lavigne Kevin',
    context: 'Avis Google · 5/5',
  },
  {
    id: 5,
    quote:
      "J'ai eu l'occasion de collaborer avec Monsieur FERRIGNO Luca pour un mariage. Son professionnalisme et son talent m'ont vraiment impressionné.\n\nDès le premier contact, Monsieur Ferrigno s'est montré très à l'écoute et a su comprendre exactement ce que je recherchais. Le jour de la séance, il a su mettre tout le monde à l'aise et capturer des moments incroyables avec une grande discrétion et beaucoup de sensibilité.\n\nLes photos sont tout simplement magnifiques, avec une qualité et une attention aux détails qui dépassent mes attentes (surtout celle de mes enfants).\n\nJe recommande vivement à tous ceux qui cherchent un photographe talentueux, professionnel et passionné. Vous ne serez pas déçus ! 😁",
    author: 'patrick Filucier',
    context: 'Avis Google · 5/5',
  },
  {
    id: 6,
    quote:
      "Luca a su capturer à la perfection l'essence du baptême de ma nièce, avec un talent et une sensibilité incroyables. Ses photos sont sublimes, et son professionnalisme est irréprochable. Je le recommande vivement !",
    author: 'BarbeRousse',
    context: 'Avis Google · 5/5',
  },
  {
    id: 7,
    quote:
      "De bons conseils comme toujours, de fantastiques tirages pour les photos, Merci encore pour votre travail et votre accueil.\nMais surtout votre professionnalisme qui est au top, je ressens la passion de votre travail à travers les photos. Je ne peux que recommander votre travail aux personnes.",
    author: 'Clement Tellier',
    context: 'Avis Google · 5/5',
  },
  {
    id: 8,
    quote:
      "La qualité des photos est parfaite.\nToujours à l’écoute et très réactif. L'envoi des photos a été fait en - de 48h .\nLuca est très professionnel je recommande.",
    author: 'Bruno Maunier (“Mauno”)',
    context: 'Avis Google · 5/5',
  },
];

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/place/LF+Photographe/@43.5522252,5.041716,17z/data=!4m8!3m7!1s0x43a61db1624efffb:0x5f357fd9df749a7c!8m2!3d43.5522252!4d5.041716!9m1!1b1!16s%2Fg%2F11rj6854_8';

const LIMIT = 220;

// Les longs avis sont repliés ; le texte complet s'affiche avec « Lire la suite »
const Quote = ({ text }) => {
  const [open, setOpen] = useState(false);
  const long = text.length > LIMIT;
  const shown = long && !open ? text.slice(0, text.lastIndexOf(' ', LIMIT)) + '…' : text;

  return (
    <>
      <p style={{ whiteSpace: 'pre-line' }}>{shown}</p>
      {long && (
        <button type="button" className={styles.readMore} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Réduire' : 'Lire la suite'}
        </button>
      )}
    </>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`} aria-labelledby="testimonials-title">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionKicker}>Avis</span>
          <h2 id="testimonials-title" className="section-title">
            Ce que disent mes clients
          </h2>
          <p className="section-subtitle">
            Messages reçus de mes clients et avis laissés sur Google.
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
                  <Quote text={item.quote} />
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

        <p style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="btn-magazine-outline">
            Voir tous les avis sur Google
            <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
          </a>
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
