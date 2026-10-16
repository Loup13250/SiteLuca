import React, { useState } from 'react';
import styles from './FAQ.module.scss';

const faqItems = [
  {
    id: 1,
    question: "Combien de temps à l'avance faut-il réserver pour un mariage ?",
    answer: "Pour les mariages en haute saison (de mai à octobre), il est vivement conseillé de réserver 8 à 14 mois à l'avance pour garantir ma disponibilité sur votre date. Pour les séances portrait, famille ou reportages d'entreprise, un délai de 2 à 4 semaines suffit généralement."
  },
  {
    id: 2,
    question: "Quel est le délai de livraison de nos photographies ?",
    answer: "Pour un mariage, un teaser de quelques photos phares vous est envoyé sous 48 heures pour partager vos premières émotions. L'ensemble de la galerie complète minutieusement retouchée vous est livré sous 3 à 4 semaines. Pour les séances portraits et famille, le délai est de 7 à 10 jours ouvrés."
  },
  {
    id: 3,
    question: "Sous quel format recevons-nous nos photos ?",
    answer: "Toutes vos photos sont livrées en très haute définition sans filigrane via une galerie en ligne privée et sécurisée par mot de passe. Vous et vos proches pouvez télécharger les fichiers originaux en un clic ou commander directement des tirages d'art et albums de prestige."
  },
  {
    id: 4,
    question: "Vous déplacez-vous en dehors des Bouches-du-Rhône ?",
    answer: "Absolument. Bien que basé à Saint-Chamas (entre Miramas et Salon-de-Provence), je couvre régulièrement toute la région PACA (Aix-en-Provence, Marseille, Luberon, Alpilles, Côte d'Azur, Var) et me déplace partout en France ou à l'étranger sur devis."
  },
  {
    id: 5,
    question: "Comment se déroule la réservation officielle ?",
    answer: "Après un premier échange (téléphonique, visio ou autour d'un café) pour valider vos attentes et nos sensibilités, nous établissons un contrat clair détaillant la prestation. La date est définitivement bloquée dès la signature du contrat et le versement d'un acompte de réservation."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className={`section ${styles.faqSection}`} aria-label="Foire aux questions">
      <div className="container">
        <div className={styles.header}>
          <span className="section-tag">Questions Fréquentes</span>
          <h2 className="section-title">Tout ce qu'il faut savoir</h2>
          <p className="section-subtitle">
            Transparence, organisation et sérénité : retrouvez les réponses aux questions les plus courantes.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={item.id} 
                className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}
              >
                <button
                  type="button"
                  className={styles.questionButton}
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                >
                  <span className={styles.questionText}>{item.question}</span>
                  <span className={styles.toggleIcon}>{isOpen ? '−' : '+'}</span>
                </button>
                
                <div 
                  id={`faq-answer-${item.id}`}
                  className={styles.answerWrapper}
                  aria-hidden={!isOpen}
                >
                  <p className={styles.answerText}>{item.answer}</p>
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
