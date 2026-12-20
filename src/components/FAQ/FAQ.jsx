import React, { useState } from 'react';
import styles from './FAQ.module.scss';
import { faqItems } from '../../data/faq';
import { SITE } from '../../data/site';

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="faq" className={`section ${styles.faqSection}`} aria-labelledby="faq-title">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">FAQ</span>
          <h2 id="faq-title" className="section-title">
            Questions fréquentes
          </h2>
          <p className="section-subtitle">
            Réservation, délais, livraison et déplacements.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqItems.map((item) => {
            const open = openId === item.id;
            return (
              <div key={item.id} className={`${styles.faqItem} ${open ? styles.open : ''}`}>
                <h3 className={styles.questionHeading}>
                  <button
                    type="button"
                    id={`faq-question-${item.id}`}
                    className={styles.questionButton}
                    onClick={() => setOpenId(open ? null : item.id)}
                    aria-expanded={open}
                    aria-controls={`faq-answer-${item.id}`}
                  >
                    <span className={styles.questionText}>{item.question}</span>
                    <span className={styles.toggleIcon} aria-hidden="true">
                      {open ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {/* Le texte reste dans le HTML même replié (lisible par les moteurs de recherche et les IA) */}
                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  className={styles.answerWrapper}
                >
                  <div className={styles.answerInner}>
                    <p className={styles.answerText}>{item.answer}</p>
                    {item.showContact && (
                      <div className={styles.contactRow}>
                        <a className={styles.phoneLink} href={`tel:${SITE.phoneHref}`}>
                          {SITE.phoneDisplay}
                        </a>
                        <a className="btn-magazine-primary" href="#contact">
                          Me contacter
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
