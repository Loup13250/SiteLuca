import React from 'react';
import styles from './Testimonials.module.scss';

const testimonials = [
  {
    id: 1,
    quote: "Luca a été bien plus qu'un simple photographe pour notre mariage. Sa discrétion lors de la cérémonie et son œil lors du coucher de soleil ont donné des clichés époustouflants que toute la famille admire encore aujourd'hui.",
    name: "Camille & Alexandre",
    context: "Mariage au Domaine de Velaux",
    date: "Saison 2024"
  },
  {
    id: 2,
    quote: "Une séance famille tout en douceur. Luca a immédiatement su mettre nos deux enfants en confiance. Les photos sont pleines de vie, lumineuses et d'un naturel désarmant. Un souvenir inestimable.",
    name: "Sophie & Julien M.",
    context: "Séance Famille en Plein Air",
    date: "Séance Automne"
  },
  {
    id: 3,
    quote: "Mandaté pour photographier plusieurs propriétés d'architecte et un mas à Salon-de-Provence. La maîtrise des perspectives, de la colorimétrie et de la lumière naturelle est exemplaire. Une collaboration professionnelle sans faille.",
    name: "Laurent V.",
    context: "Immobilier & Architecture",
    date: "Projets Prestige"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className={`section ${styles.testimonialsSection}`} aria-label="Témoignages Clients">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Avis & Confiance</span>
          <h2 className="section-title">Ce que racontent mes clients</h2>
          
          <div className={styles.ratingBadge}>
            <div className={styles.stars}>★★★★★</div>
            <span className={styles.ratingText}>5.0 / 5 · Recommandé à 100% en Provence</span>
          </div>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map(item => (
            <article key={item.id} className={styles.testimonialCard}>
              <div className={styles.cardHeader}>
                <span className={styles.quoteMark}>“</span>
                <div className={styles.cardStars}>★★★★★</div>
              </div>

              <blockquote className={styles.quoteText}>
                {item.quote}
              </blockquote>

              <div className={styles.cardFooter}>
                <div className={styles.authorAvatar}>
                  {item.name.charAt(0)}
                </div>
                <div className={styles.authorDetails}>
                  <h4 className={styles.authorName}>{item.name}</h4>
                  <span className={styles.authorContext}>{item.context}</span>
                  <span className={styles.authorDate}>{item.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
