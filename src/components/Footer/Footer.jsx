import React from 'react';
import { Link } from 'react-scroll';
import styles from './Footer.module.scss';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.brandCol}>
            <span className={styles.brandTitle}>Luca Ferrigno</span>
            <span className={styles.brandSubtitle}>Photographe Professionnel · Provence</span>
            <p className={styles.brandDesc}>
              Capturer l'émotion sincère, la complicité et la lumière naturelle pour créer 
              un patrimoine visuel intemporel.
            </p>
          </div>

          <div className={styles.linksCol}>
            <h4 className={styles.colHeading}>Navigation</h4>
            <ul className={styles.linkList}>
              <li><Link to="hero" smooth={true} duration={600} offset={-80}>Accueil</Link></li>
              <li><Link to="services" smooth={true} duration={600} offset={-80}>Prestations</Link></li>
              <li><Link to="portfolio" smooth={true} duration={600} offset={-80}>Portfolio</Link></li>
              <li><Link to="about" smooth={true} duration={600} offset={-80}>L'Artiste</Link></li>
              <li><Link to="testimonials" smooth={true} duration={600} offset={-80}>Témoignages</Link></li>
              <li><Link to="faq" smooth={true} duration={600} offset={-80}>FAQ</Link></li>
              <li><Link to="contact" smooth={true} duration={600} offset={-80}>Contact & Devis</Link></li>
            </ul>
          </div>

          <div className={styles.servicesCol}>
            <h4 className={styles.colHeading}>Spécialités</h4>
            <ul className={styles.linkList}>
              <li><Link to="services" smooth={true} duration={600} offset={-80}>Mariages en Provence</Link></li>
              <li><Link to="services" smooth={true} duration={600} offset={-80}>Séances Famille & Maternité</Link></li>
              <li><Link to="services" smooth={true} duration={600} offset={-80}>Reportages Événementiels</Link></li>
              <li><Link to="services" smooth={true} duration={600} offset={-80}>Immobilier & Architecture</Link></li>
            </ul>
          </div>

          <div className={styles.zoneCol}>
            <h4 className={styles.colHeading}>Zone Géographique</h4>
            <p className={styles.zoneText}>
              Basé à Saint-Chamas (13250). Déplacements à Miramas, Istres, Salon-de-Provence, 
              Aix-en-Provence, Marseille, Alpilles, Luberon et toute la région PACA.
            </p>
            <button 
              type="button" 
              className={styles.scrollTopBtn}
              onClick={scrollToTop}
              aria-label="Retourner en haut de page"
            >
              <span>Haut de page</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Luca Ferrigno Photographe. Tous droits réservés.
          </p>
          <div className={styles.bottomMeta}>
            <span>SIRET & Activité déclarée</span>
            <span>·</span>
            <span>Création & Direction Artistique</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
