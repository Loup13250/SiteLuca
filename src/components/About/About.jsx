import React from 'react';
import { Link } from 'react-scroll';
import styles from './About.module.scss';
import aboutImage from '../../assets/images/Luca.webp';

const About = () => {
  return (
    <section id="about" className={`section ${styles.aboutSection}`} aria-label="À propos de Luca Ferrigno">
      <div className="container">
        <div className={styles.contentGrid}>
          {/* Portrait Column */}
          <div className={styles.imageCol}>
            <div className={styles.imageFrame}>
              <div className={styles.frameBorder}></div>
              <img 
                src={aboutImage} 
                alt="Luca Ferrigno, photographe professionnel en Provence" 
                className={styles.portraitImage}
                loading="lazy"
              />
              <div className={styles.imageTag}>
                <span className={styles.tagDot}></span>
                <span>Luca Ferrigno · Photographe</span>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className={styles.textCol}>
            <span className="section-tag">Rencontre & Philosophie</span>
            <h2 className={styles.title}>
              Révéler la poésie du réel, <br />
              <span className={styles.titleItalic}>sans artifice ni pose forcée.</span>
            </h2>

            <p className={styles.leadText}>
              Basé à Saint-Chamas, au cœur de la Provence entre étang de Berre et Alpilles, 
              je parcours notre région lumineuse pour capturer vos histoires les plus précieuses.
            </p>

            <p className={styles.bodyText}>
              Mon approche s'inspire du photojournalisme documentaire et de la photographie éditoriale. 
              Plutôt que des sourires crispés ou des mises en scène rigides, je recherche l'intensité d'un regard furtif, 
              la complicité d'un éclat de rire et la douceur des lumières dorées de fin de journée.
            </p>

            <p className={styles.bodyText}>
              Que ce soit pour sceller votre mariage, célébrer l'arrivée d'un enfant ou sublimer un lieu d'exception, 
              je mets mon écoute, ma discrétion et ma rigueur technique au service de votre patrimoine émotionnel.
            </p>

            {/* Credibility Stats */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>6+</span>
                <span className={styles.statLabel}>Années d'expérience</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Émotion & Spontanéité</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>PACA</span>
                <span className={styles.statLabel}>Bouches-du-Rhône & Déplacements</span>
              </div>
            </div>

            <div className={styles.actionWrap}>
              <Link to="contact" smooth={true} duration={600} offset={-80} className="btn-magazine-primary">
                <span>Échanger sur votre projet</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
