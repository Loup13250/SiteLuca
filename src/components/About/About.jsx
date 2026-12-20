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
              Passionné par l’image, la technique et la création, j’ai toujours été attiré par les différentes façons de capturer et de raconter le monde qui m’entoure.
            </p>

            <p className={styles.bodyText}>
              Depuis mes débuts en 2021, la photographie m’a amené à découvrir des univers très différents : événements, concerts, musique, sport, rencontres et moments de vie. Autant d’expériences qui ont façonné mon regard et fait évoluer ma manière de photographier.
            </p>

            <p className={styles.bodyText}>
              J’aime particulièrement les images spontanées, celles qui racontent quelque chose sans avoir besoin d’être mises en scène. Un regard, une expression, une ambiance, un instant inattendu… C’est souvent dans ces détails que je trouve ce qui rend une photographie intéressante.
            </p>

            <p className={styles.bodyText}>
              Au-delà de la photographie, je suis passionné de musique, de technologie et de tout ce qui touche à la création. Je suis naturellement curieux, toujours intéressé par de nouveaux univers, de nouvelles expériences et de nouvelles façons de voir les choses.
            </p>

            <p className={styles.bodyText}>
              Aujourd’hui, je continue de faire évoluer mon approche avec la même envie : créer des images qui ont du sens, qui transmettent une émotion et qui racontent une histoire.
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
                  <span className={styles.valueTitle}>Spontané</span>
                  <p>Je privilégie les expressions naturelles et les moments authentiques plutôt que les poses figées.</p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <span className={styles.valueIcon} aria-hidden="true">✦</span>
                <div className={styles.valueText}>
                  <span className={styles.valueTitle}>Retouche soignée</span>
                  <p>Chaque photo est retouchée une par une, en haute définition et livrées dans une galerie privée en ligne.</p>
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
