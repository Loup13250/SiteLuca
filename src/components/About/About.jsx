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
                  alt="Portrait de Luca Ferrigno, photographe professionnel, souriant"
                  className={styles.portraitImage}
                  width="900"
                  height="1350"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className={styles.textCol}>
            <span className={styles.sectionKicker}>À propos</span>
            <h2 id="about-title" className={styles.title}>
              Qui suis-je ?
            </h2>

            <p className={styles.leadText}>
              Moi c’est Luca Ferrigno, photographe des Bouches-du-Rhône.
            </p>

            <p className={styles.bodyText}>
              Mon terrain principal, ce sont les soirées, les DJ et les événements, y compris ceux des villes et des collectivités. Je photographie aussi les fêtes, les anniversaires, le sport, les portraits et l’immobilier. Je capte les moments sur le vif, sans vous faire poser pendant des heures.
            </p>

            <p className={styles.bodyText}>
              Je suis principalement autour de Salon-de-Provence et je me déplace partout.
            </p>

            <div className={styles.valuesList}>
              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Lumière naturelle</span>
                  <p>Des photos naturelles, sans effets exagérés.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Discrétion</span>
                  <p>Je suis présent aux moments importants sans vous gêner.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Retouche</span>
                  <p>Chaque photo est retouchée une par une, en haute définition.</p>
                </div>
              </div>
            </div>

            <div className={styles.actionWrap}>
              <a href="#contact" className="btn-magazine-primary">
                <span>Me contacter</span>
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
