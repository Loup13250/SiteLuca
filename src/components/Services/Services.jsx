import React from 'react';
import { Link } from 'react-scroll';
import styles from './Services.module.scss';
import s1 from '../../assets/images/services/Evenements.webp';
import s2 from '../../assets/images/services/Famille.webp';
import s3 from '../../assets/images/services/Immobilier.webp';
import s4 from '../../assets/images/services/Mariages.webp';

const Services = () => {
  const services = [
    {
      id: "mariage",
      number: "01",
      title: "Mariages d'Exception",
      tag: "Reportage Complet",
      description: "Des préparatifs jusqu'à la pièce montée, je capture la spontanéité des regards, les larmes de joie et la beauté de chaque instant sans jamais m'imposer.",
      features: ["Présence discrète des préparatifs à la soirée", "Galerie en ligne privée haute définition", "Retouches colorimétriques signature"],
      image: s4,
      alt: "Photographie de mariage en Provence par Luca Ferrigno"
    },
    {
      id: "famille",
      number: "02",
      title: "Famille & Maternité",
      tag: "Portraits Intimistes",
      description: "Des séances en lumière naturelle, au cœur des paysages sauvages de Provence ou chez vous, pour célébrer la tendresse de votre famille.",
      features: ["Séance en extérieur ou à domicile", "Mise en confiance des enfants et parents", "Sélection de clichés d'art prêts à imprimer"],
      image: s2,
      alt: "Séance photo famille et portrait complice"
    },
    {
      id: "evenement",
      number: "03",
      title: "Événements & Soirées",
      tag: "Reportage Vivant",
      description: "Festivals, concerts, soirées privées ou galas d'entreprise : un regard dynamique et percutant qui retranscrit l'énergie de l'instant.",
      features: ["Prises de vue dynamiques et captivantes", "Optimisation des ambiances lumineuses complexes", "Livraison rapide pour communication"],
      image: s1,
      alt: "Reportage photo événementiel et concert"
    },
    {
      id: "immobilier",
      number: "04",
      title: "Immobilier & Architecture",
      tag: "Valorisation de Prestige",
      description: "Donnez une dimension haut de gamme à vos biens d'exception, hébergements touristiques ou réalisations d'architecte avec des perspectives parfaites.",
      features: ["Mise en valeur des volumes et lumières", "Équipement grand angle calibré", "Clichés haute résolution pour annonces et presse"],
      image: s3,
      alt: "Photographie immobilière professionnelle et architecture"
    }
  ];

  return (
    <section id="services" className={`section ${styles.servicesSection}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Prestations & Savoir-Faire</span>
          <h2 className="section-title">Une approche sur-mesure pour chaque instant</h2>
          <p className="section-subtitle">
            Chaque projet est unique. Je mets mon œil artistique et mon matériel professionnel
            au service de vos émotions pour créer des souvenirs impérissables.
          </p>
        </div>
        
        <div className={styles.servicesGrid}>
          {services.map(service => (
            <article key={service.id} className={styles.serviceCard}>
              <div className={styles.imageContainer}>
                <img 
                  src={service.image} 
                  alt={service.alt} 
                  className={styles.serviceImage}
                  loading="lazy"
                />
                <span className={styles.serviceNumber}>{service.number}</span>
                <span className={styles.serviceTagBadge}>{service.tag}</span>
              </div>

              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
                
                <ul className={styles.featureList}>
                  {service.features.map((feat, idx) => (
                    <li key={idx} className={styles.featureItem}>
                      <span className={styles.bullet}>✦</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="contact"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className={styles.cardCta}
                >
                  <span>Demander un devis personnalisé</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;