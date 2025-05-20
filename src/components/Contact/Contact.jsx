import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import styles from './Contact.module.scss';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [statusMessage, setStatusMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");
    
    emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      e.target,
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    )
    .then(
      (result) => {
        setStatusMessage("Votre message a bien été envoyé ! Merci 😊");
        // Réinitialiser le formulaire
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        
        // Réinitialiser le message de succès après 5 secondes
        setTimeout(() => {
          setStatusMessage("");
        }, 5000);
      },
      (error) => {
        console.error("Erreur : ", error);
        setStatusMessage("Une erreur est survenue. Veuillez réessayer plus tard.");
      }
    )
    .finally(() => {
      setIsSubmitting(false);
    });
  };

return (
    <section id="contact" className={styles.contact}>
        <div className="container">
            <div className={styles.sectionHeader}>
                <h2 className="section-title">Travaillons ensemble</h2>
                <p className="section-subtitle">
                    Vous avez un projet en tête ? N'hésitez pas à me contacter pour en discuter.
                </p>
            </div>
            
            <div className={styles.contactContent}>
                <div className={styles.contactInfo}>
                    <h3 className={styles.infoTitle}>Informations de contact</h3>
                    
                    <div className={styles.infoItem}>
                        <div className={styles.infoIcon}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <div>
                            <h4>Téléphone</h4>
                            <p><a href="tel:+33612345678">+33 6 12 34 56 78</a></p>
                        </div>
                    </div>
                    
                    <div className={styles.infoItem}>
                        <div className={styles.infoIcon}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <h4>Email</h4>
                            <p><a href="mailto:luca.ferrigno@gmail.com">luca.ferrigno@gmail.com</a></p>
                        </div>
                    </div>
                    
                    <div className={styles.infoItem}>
                        <div className={styles.infoIcon}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4>Adresse</h4>
                            <p>142 Chem. de Canteperdrix<br />13250 Saint-Chamas</p>
                        </div>
                    </div>
                    
                   <div className={styles.socialLinks}>
  <h3>Suivez-moi</h3>
  <div className={styles.socialIcons}>
    <button 
      type="button" 
      className={styles.socialIcon} 
      aria-label="Instagram" 
      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
      onClick={() => window.open('https://www.instagram.com/lf.photographe/', '_blank')}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    </button>
    <button 
      type="button" 
      className={styles.socialIcon} 
      aria-label="Facebook" 
      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
      onClick={() => window.open('https://www.facebook.com/profile.php?id=100089865474880', '_blank')}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
      </svg>
    </button>
    <button 
      type="button" 
      className={styles.socialIcon} 
      aria-label="LinkedIn" 
      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
      onClick={() => window.open('https://www.linkedin.com/in/luca-ferrigno-a57295239/?trk=organization_guest_main-feed-card-text&originalSubdomain=fr', '_blank')}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    </button>
  </div>
</div>
                </div>
                
                <div className={styles.contactForm}>
                    <h3 className={styles.formTitle}>Envoyez-moi un message</h3>
                    
                    {statusMessage && (
                        <div className={statusMessage.includes("erreur") ? styles.errorMessage : styles.successMessage}>
                            {statusMessage}
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Nom</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                placeholder="Votre nom"
                                value={formData.name} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                        
                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                placeholder="Votre email"
                                value={formData.email} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                        
                        <div className={styles.formGroup}>
                            <label htmlFor="subject">Sujet</label>
                            <input 
                                type="text" 
                                id="subject" 
                                name="subject" 
                                placeholder="Sujet de votre message"
                                value={formData.subject} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                        
                        <div className={styles.formGroup}>
                            <label htmlFor="message">Message</label>
                            <textarea 
                                id="message" 
                                name="message" 
                                rows="5" 
                                placeholder="Votre message"
                                value={formData.message} 
                                onChange={handleChange} 
                                required 
                            ></textarea>
                        </div>
                        
                        <button 
                            type="submit" 
                            className={`btn btn-primary ${styles.submitBtn}`}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
);
};

export default Contact;