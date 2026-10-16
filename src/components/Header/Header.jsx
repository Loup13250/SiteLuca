import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Header.module.scss';
import { SITE } from '../../data/site';

const links = [
  { href: '#hero', label: 'Accueil' },
  { href: '#services', label: 'Prestations' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: "L'artiste" },
  { href: '#testimonials', label: 'Témoignages' },
  { href: '#faq', label: 'FAQ' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const drawerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Verrouillage du défilement + focus dans le menu tant qu'il est ouvert
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen) closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleDrawerKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      return;
    }
    if (e.key !== 'Tab') return;
    // Piège à focus : Tab / Maj+Tab restent à l'intérieur du menu ouvert
    const focusables = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          <a href="#hero" className={styles.brand} aria-label="Luca Ferrigno, photographe — retour en haut de page">
            <span className={styles.brandTitle}>Luca Ferrigno</span>
            <span className={styles.brandSubtitle}>Photographe Professionnel</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Navigation principale">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={styles.navLink}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className={styles.headerRight}>
            <a href="#contact" className={styles.headerCta}>
              Contact &amp; devis
            </a>

            <button
              type="button"
              ref={toggleRef}
              className={styles.mobileMenuToggle}
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <span className={`${styles.hamburgerLine} ${menuOpen ? styles.lineTop : ''}`}></span>
              <span className={`${styles.hamburgerLine} ${menuOpen ? styles.lineBottom : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile */}
      <div
        className={`${styles.mobileDrawerOverlay} ${menuOpen ? styles.active : ''}`}
        onClick={() => closeMenu()}
        aria-hidden="true"
      />

      <div
        id="menu-mobile"
        ref={drawerRef}
        className={`${styles.mobileDrawer} ${menuOpen ? styles.active : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        onKeyDown={handleDrawerKeyDown}
      >
        <div className={styles.drawerHeader}>
          <div className={styles.drawerBrand}>
            <span>Luca Ferrigno</span>
            <small>Photographe</small>
          </div>
          <button
            type="button"
            ref={closeRef}
            className={styles.closeDrawerButton}
            onClick={() => closeMenu()}
            aria-label="Fermer le menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className={styles.drawerLinks} aria-label="Navigation mobile">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => closeMenu(false)}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => closeMenu(false)} className={styles.drawerCta}>
            Prendre contact
          </a>
        </nav>

        <div className={styles.drawerFooter}>
          <p>
            {SITE.address.city} · Miramas · Istres · PACA
          </p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
    </>
  );
};

export default Header;
