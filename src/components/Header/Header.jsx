import React, { useState } from 'react';
import { Link } from 'react-scroll';
import styles from './Header.module.scss';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    document.body.style.overflow = mobileMenuOpen ? '' : 'hidden';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <nav className={styles.nav} role="navigation" aria-label="Menu principal">
        <div className={styles.container}>
          <button 
            type="button" 
            className={styles.logo} 
            aria-label="Accueil"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className={styles.logoText}>
              <span className={styles.logoInitial}>L</span>
              <span className={styles.logoSeparator} aria-hidden="true"></span>
              <span className={styles.logoInitial}>F</span>
            </div>
          </button>
          <div className={styles.desktopMenu}>
            <Link to="hero" smooth={true} duration={500} offset={-80}>Accueil</Link>
            <Link to="services" smooth={true} duration={500} offset={-80}>Services</Link>
            <Link to="portfolio" smooth={true} duration={500} offset={-80}>Portfolio</Link>
            <Link to="about" smooth={true} duration={500} offset={-80}>À propos</Link>
            <Link to="contact" smooth={true} duration={500} offset={-80}>Contact</Link>
          </div>
          <button 
            className={styles.mobileMenuButton} 
            onClick={toggleMobileMenu} 
            aria-expanded={mobileMenuOpen} 
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={styles.menuIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <title>Icône menu</title>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`${styles.mobileMenuOverlay} ${mobileMenuOpen ? styles.active : ''}`} 
        onClick={closeMobileMenu} 
        aria-hidden={!mobileMenuOpen}
      ></div>
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.active : ''}`} role="menu">
        <div className={styles.mobileMenuHeader}>
          <span className={styles.mobileMenuTitle}>Menu</span>
          <button className={styles.closeButton} onClick={closeMobileMenu} aria-label="Fermer le menu">
            <svg xmlns="http://www.w3.org/2000/svg" className={styles.closeIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <title>Icône fermeture</title>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className={styles.mobileMenuLinks}>
          <Link to="hero" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu}>Accueil</Link>
          <Link to="services" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu}>Services</Link>
          <Link to="portfolio" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu}>Portfolio</Link>
          <Link to="about" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu}>À propos</Link>
          <Link to="contact" smooth={true} duration={500} offset={-80} onClick={closeMobileMenu}>Contact</Link>
        </div>
      </div>
    </>
  );
};

export default Header;
