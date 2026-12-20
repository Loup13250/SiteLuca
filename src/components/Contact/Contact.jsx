import React, { useState, useEffect } from 'react';
import { categories } from '../../data/categories';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.scss';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: categories[0].service,
    eventDate: '',
    message: ''
  });
  
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // « Demander un devis » depuis une catégorie présélectionne la prestation
  useEffect(() => {
    const select = (e) => setFormData((data) => ({ ...data, serviceType: e.detail }));
    window.addEventListener('lf:service', select);
    return () => window.removeEventListener('lf:service', select);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();

    // Anti-spam honeypot verification
    if (honeypot) {
      // Fake success for bots without sending email
      setStatus({
        type: 'success',
        message: 'Votre message a bien été transmis. Merci !'
      });
      return;
    }

    // Basic email sanity check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: 'error',
        message: 'Veuillez renseigner une adresse email valide.'
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    // Format message with service type and date
    const templateParams = {
      from_name: formData.name,
      reply_to: formData.email,
      phone: formData.phone || 'Non renseigné',
      service_type: formData.serviceType,
      event_date: formData.eventDate || 'Non spécifiée',
      message: formData.message,
      // Default subject field if mapped in template
      subject: `[${formData.serviceType}] Nouvelle demande de ${formData.name}`
    };
    
    const serviceId = import.meta.env?.VITE_EMAILJS_SERVICE_ID || process.env?.REACT_APP_EMAILJS_SERVICE_ID || 'service_ck9usjd';
    const templateId = import.meta.env?.VITE_EMAILJS_TEMPLATE_ID || process.env?.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_wd9nr2d';
    const publicKey = import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || process.env?.REACT_APP_EMAILJS_PUBLIC_KEY || 'yezRVIH2vdIVfHmj9';

    emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    )
    .then(
      () => {
        setStatus({
          type: 'success',
          message: 'Merci pour votre message ! Je vous réponds personnellement sous 24 à 48 heures.'
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          serviceType: categories[0].service,
          eventDate: '',
          message: ''
        });
      },
      (error) => {
        console.error("Erreur EmailJS : ", error);
        setStatus({
          type: 'error',
          message: 'Une erreur technique est survenue. N\'hésitez pas à me joindre directement par téléphone.'
        });
      }
    )
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className={`section ${styles.contactSection}`} aria-label="Contact et Réservation">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Contactez-moi</h2>
          <p className="section-subtitle">
            Envoyez-moi un message ou contactez-moi par WhatsApp.
          </p>
        </div>
        
        <div className={styles.contactGrid}>
          {/* Contact Details Card */}
          <div className={styles.detailsCard}>
            <h3 className={styles.cardHeading}>Coordonnées Directes</h3>
            <p className={styles.cardLead}>
              Par téléphone, WhatsApp ou e-mail.
            </p>

            <div className={styles.infoItems}>
              <a href="tel:+33781843217" className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <span className={styles.infoLabel}>Téléphone & WhatsApp</span>
                  <span className={styles.infoValue}>07 81 84 32 17</span>
                </div>
              </a>

              <a href="mailto:luca.ferrigno010@gmail.com" className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <span className={styles.infoLabel}>Email</span>
                  <span className={styles.infoValue}>luca.ferrigno010@gmail.com</span>
                </div>
              </a>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className={styles.infoLabel}>Zone d'intervention</span>
                  <span className={styles.infoValue}>Bouches-du-Rhône, surtout vers Salon-de-Provence · Je me déplace partout</span>
                </div>
              </div>
            </div>

            <div className={styles.socialBlock}>
              <span className={styles.socialTitle}>Réseaux Sociaux</span>
              <div className={styles.socialButtons}>
                <a 
                  href="https://www.instagram.com/lf.photographe/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialBtn}
                  aria-label="Profil Instagram de Luca Ferrigno"
                >
                  Instagram
                  <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
                </a>
                <a 
                  href="https://www.facebook.com/profile.php?id=100089865474880" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialBtn}
                  aria-label="Page Facebook de Luca Ferrigno"
                >
                  Facebook
                  <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/luca-ferrigno-a57295239/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialBtn}
                  aria-label="Profil LinkedIn de Luca Ferrigno"
                >
                  LinkedIn
                  <span className="visually-hidden"> (s’ouvre dans un nouvel onglet)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h3 className={styles.cardHeading}>Formulaire de Demande</h3>

            {status.message && (
              <div 
                className={`${styles.statusAlert} ${status.type === 'error' ? styles.alertError : styles.alertSuccess}`}
                role="alert"
              >
                {status.type === 'success' ? '✓ ' : '⚠ '}
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              {/* Invisible Honeypot Anti-Spam */}
              <div style={{ display: 'none' }} aria-hidden="true">
                <label htmlFor="bot_field">Ne pas remplir si vous êtes humain</label>
                <input
                  type="text"
                  id="bot_field"
                  name="bot_field"
                  tabIndex="-1"
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>Votre Nom &amp; Prénom *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="ex. Julie &amp; Thomas"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>Votre Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="ex. julie@exemple.fr"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    aria-required="true"
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="ex. 06 00 00 00 00"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="serviceType" className={styles.label}>Type de Prestation</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.service}>{c.service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="eventDate" className={styles.label}>Date ou période envisagée</label>
                <input
                  type="text"
                  id="eventDate"
                  name="eventDate"
                  placeholder="ex. Été 2027, samedi 12 juin..."
                  value={formData.eventDate}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>Votre message ou détails de votre projet *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Le lieu, la date, ce que vous souhaitez..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  aria-required="true"
                  className={styles.textarea}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-magazine-primary ${styles.submitButton}`}
              >
                <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer ma demande'}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>

              <p style={{ fontSize: '0.8rem' }}>
                Vos informations servent uniquement à répondre à votre demande.{' '}
                <a href="/confidentialite.html" style={{ textDecoration: 'underline' }}>Politique de confidentialité</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;