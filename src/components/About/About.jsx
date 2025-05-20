import React from 'react';
import styles from './About.module.scss';
import aboutImage from '../../assets/images/Luca.webp'; 

const About = () => {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.imageContainer}>
            <img 
               src={aboutImage} 
  alt="Luca Ferrigno Photographe" 
  className={styles.image}
            />
          </div>
          <div className={styles.textContent}>
            <h2 className={styles.title}>L'art de capturer l'instant</h2>
            <p className={styles.paragraph}>
              Passionné par la photographie depuis l'enfance, je m'efforce de capturer l'essence de chaque moment avec authenticité et créativité.
            </p>
            <p className={styles.paragraph}>
              Que ce soit pour immortaliser votre mariage, mettre en valeur votre bien immobilier ou créer des souvenirs familiaux intemporels, mon approche personnalisée garantit des résultats qui dépasseront vos attentes.
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.icon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className={styles.featureTitle}>Équipement professionnel</h3>
                  <p className={styles.featureText}>Matériel haut de gamme</p>
                </div>
              </div>
              <div className={styles.feature}>
                <div className={styles.featureIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={styles.icon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className={styles.featureTitle}> 6+ ans d'expérience</h3>
                  <p className={styles.featureText}>Expertise reconnue</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
