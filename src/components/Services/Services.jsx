import React from 'react';
import styles from './Services.module.scss';
import s1 from '../../assets/images/services/Evenements.webp';
import s2 from '../../assets/images/services/Famille.webp';
import s3 from '../../assets/images/services/Immobilier.webp';
import s4 from '../../assets/images/services/Mariages.webp';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Photos de Famille",
      description: "Immortalisez vos moments précieux en famille avec des portraits authentiques et pleins d'émotions.",
      image: s2,
      alt: "Photographie de famille, portrait authentique et émouvant"
    },
    {
      id: 2,
      title: "Mariages",
      description: "Capturez chaque moment magique de votre journée spéciale avec élégance et sensibilité.",
      image: s4,
      alt: "Photographie de mariage, moments magiques et élégants"
    },
    {
      id: 3,
      title: "Événements",
      description: "Des reportages dynamiques et vivants pour tous vos événements professionnels ou personnels.",
      image: s1,
      alt: "Photographie d'événement, reportage dynamique et vivant"
    },
    {
      id: 4,
      title: "Immobilier",
      description: "Mettez en valeur votre bien immobilier avec des photos professionnelles qui attirent l'attention.",
      image: s3,
      alt: "Photographie immobilière, mise en valeur de biens"
    }
  ];

  return (
    <section id="services" className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Mes Services</h2>
          <p className={styles.subtitle}>Découvrez les différentes prestations que je propose pour répondre à tous vos besoins photographiques.</p>
        </div>
        
        <div className={styles.servicesGrid}>
          {services.map(service => (
            <div key={service.id} className={styles.serviceCard}>
              <img src={service.image} alt={service.title} className={styles.serviceImage} />
              <div className={styles.serviceContent}>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;