import React from 'react';
import styles from './About.module.scss';
import aboutImage from '../../assets/images/Luca.webp';

const About = () => {
  return (
    <section id="about" className={`section ${styles.aboutSection}`} aria-labelledby="about-title">
      <div className="container">
        <div className={styles.contentGrid}>
          <div className={styles.imageCol}>
            <div className={styles.imageFrame}>
              <div className={styles.photo}>
                <img
                  src={aboutImage}
                  alt="Portrait de Luca Ferrigno, photographe professionnel en Provence, souriant"
                  className={styles.portraitImage}
                  width="900"
                  height="1122"
                  loading="lazy"
                  decoding="async"
                />
                <p className={styles.imageTag}>
                  <span className={styles.tagDot} aria-hidden="true"></span>
                  <span>Luca Ferrigno · Photographe</span>
                </p>
              </div>
            </div>
          </div>

          <div className={styles.textCol}>
            <span className="section-tag">À propos</span>
            <h2 id="about-title" className={styles.title}>
              L’art de capturer
              <span className={styles.titleItalic}> l’instant</span>
            </h2>

            <p className={styles.leadText}>
              Passionné par la photographie depuis l’enfance, je m’efforce de capturer l’essence de chaque
              moment avec authenticité et créativité.
            </p>

            <p className={styles.bodyText}>
              Que ce soit pour immortaliser votre mariage, mettre en valeur votre bien immobilier ou créer des
              souvenirs familiaux intemporels, mon approche personnalisée garantit des résultats qui
              dépasseront vos attentes.
            </p>

            <p className={styles.bodyText}>
              Je suis basé à Saint-Chamas, près de Miramas et d’Istres, et je me déplace dans toute la région
              PACA.
            </p>

            <dl className={styles.statsGrid}>
              <div className={styles.statCard}>
                <dt className={styles.statLabel}>Années d’expérience</dt>
                <dd className={styles.statNumber}>6+</dd>
              </div>
              <div className={styles.statCard}>
                <dt className={styles.statLabel}>Spécialités</dt>
                <dd className={styles.statNumber}>4</dd>
              </div>
              <div className={styles.statCard}>
                <dt className={styles.statLabel}>Zone d’intervention</dt>
                <dd className={styles.statNumber}>PACA</dd>
              </div>
            </dl>

            <div className={styles.actionWrap}>
              <a href="#contact" className="btn-magazine-primary">
                <span>Parler de votre projet</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
