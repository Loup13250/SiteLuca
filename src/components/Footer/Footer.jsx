import React from 'react';
import styles from './Footer.module.scss';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <h2 className={styles.footerTitle}>Luca Ferrigno</h2>
            <p className={styles.footerDescription}>
              Photographe professionnel capturant vos plus beaux moments avec style et émotion.
            </p>
          </div>
          
          <div className={styles.footerLinks}>
            <h3 className={styles.footerHeading}>Liens rapides</h3>
            <ul>
              <li>
                <a 
                  href="#hero" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('hero');
                  }}
                  aria-label="Aller à la section Accueil"
                >
                  Accueil
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="Aller à la section Services"
                >
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('portfolio');
                  }}
                  aria-label="Aller à la section Portfolio"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  aria-label="Aller à la section À propos"
                >
                  À propos
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('contact');
                  }}
                  aria-label="Aller à la section Contact"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          <div className={styles.footerServices}>
            <h3 className={styles.footerHeading}>Services</h3>
            <ul>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="Découvrir le service Photos de Famille"
                >
                  Photos de Famille
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="Découvrir le service Mariages"
                >
                  Mariages
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="Découvrir le service Événements"
                >
                  Événements
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="Découvrir le service Immobilier"
                >
                  Immobilier
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} Luca Ferrigno. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
