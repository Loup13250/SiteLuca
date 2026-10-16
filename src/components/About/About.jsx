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
            <span className={styles.sectionKicker}>Rencontre &amp; Philosophie</span>
            <h2 id="about-title" className={styles.title}>
              Derrière l’objectif, je cherche le vivant, pas le parfait.
            </h2>

            <p className={styles.leadText}>
              Plutôt que des poses figées et des sourires forcés, ce qui me touche en photo, ce sont les gestes imprévus : 
              un regard complice avant la cérémonie, un éclat de rire qui échappe, la lumière dorée d’une fin de journée.
            </p>

            <p className={styles.bodyText}>
              Mon approche est celle du reportage : être là avec discrétion et bienveillance pour vous laisser vivre pleinement votre moment, 
              tout en captant chaque émotion pour créer des images intemporelles que vous aurez plaisir à redécouvrir dans vingt ans.
            </p>

            <p className={styles.bodyText}>
              Installé à Saint-Chamas, je me déplace à Miramas, Istres, Salon et dans toute la région PACA au rythme de vos projets.
            </p>

            <div className={styles.valuesList}>
              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Lumière naturelle &amp; spontanéité</span>
                  <p>Pas d’artifice lourd : des images sincères et vivantes qui vous ressemblent.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Discrétion &amp; écoute le jour J</span>
                  <p>Présent à chaque instant clé sans jamais m’imposer pour que vous soyez libres.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Traitement soigné &amp; intemporel</span>
                  <p>Chaque photo est développée et retouchée individuellement en haute définition.</p>
                </div>
              </div>
            </div>

            <div className={styles.actionWrap}>
              <a href="#contact" className="btn-magazine-primary">
                <span>Échanger sur votre projet</span>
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
