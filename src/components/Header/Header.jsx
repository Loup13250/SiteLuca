import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import styles from './Header.module.scss';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => {
      const nextState = !prev;
      document.body.style.overflow = nextState ? 'hidden' : '';
      return nextState;
    });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`} role="banner">
        <div className={styles.container}>
          <button
            type="button"
            className={styles.brand}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Luca Ferrigno - Retour en haut de page"
          >
            <span className={styles.brandTitle}>Luca Ferrigno</span>
            <span className={styles.brandSubtitle}>Photographe · Provence</span>
          </button>

          <nav className={styles.desktopNav} role="navigation" aria-label="Navigation principale">
            <Link to="hero" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              Accueil
            </Link>
            <Link to="services" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              Prestations
            </Link>
            <Link to="portfolio" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              Portfolio
            </Link>
            <Link to="about" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              L'Artiste
            </Link>
            <Link to="testimonials" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              Témoignages
            </Link>
            <Link to="faq" smooth={true} duration={600} offset={-80} className={styles.navLink}>
              FAQ
            </Link>
          </nav>

          <div className={styles.headerRight}>
            <Link
              to="contact"
              smooth={true}
              duration={600}
              offset={-80}
              className={styles.headerCta}
            >
              Contact & Devis
            </Link>

            <button
              type="button"
              className={styles.mobileMenuToggle}
              onClick={toggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.lineTop : ''}`}></span>
              <span className={`${styles.hamburgerLine} ${mobileMenuOpen ? styles.lineBottom : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`${styles.mobileDrawerOverlay} ${mobileMenuOpen ? styles.active : ''}`}
        onClick={closeMobileMenu}
        aria-hidden={!mobileMenuOpen}
      />
      
      <div className={`${styles.mobileDrawer} ${mobileMenuOpen ? styles.active : ''}`} role="dialog" aria-modal="true">
        <div className={styles.drawerHeader}>
          <div className={styles.drawerBrand}>
            <span>Luca Ferrigno</span>
            <small>Photographe</small>
          </div>
          <button
            type="button"
            className={styles.closeDrawerButton}
            onClick={closeMobileMenu}
            aria-label="Fermer le menu"
          >
            ✕
          </button>
        </div>

        <nav className={styles.drawerLinks}>
          <Link to="hero" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>01</span> Accueil
          </Link>
          <Link to="services" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>02</span> Prestations
          </Link>
          <Link to="portfolio" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>03</span> Portfolio
          </Link>
          <Link to="about" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>04</span> L'Artiste
          </Link>
          <Link to="testimonials" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>05</span> Témoignages
          </Link>
          <Link to="faq" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu}>
            <span>06</span> FAQ
          </Link>
          <Link to="contact" smooth={true} duration={600} offset={-80} onClick={closeMobileMenu} className={styles.drawerCta}>
            Prendre contact
          </Link>
        </nav>

        <div className={styles.drawerFooter}>
          <p>Saint-Chamas · Miramas · Istres · PACA</p>
          <a href="tel:+33612345678">+33 6 12 34 56 78</a>
        </div>
      </div>
    </>
  );
};

export default Header;
