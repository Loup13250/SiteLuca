// Images des prestations
import sMariage from '../assets/images/services/Mariages.webp';
import sEvenement from '../assets/images/services/Evenements.webp';
import sImmo from '../assets/images/services/Immobilier.webp';

// Images du carrousel
import c1 from '../assets/images/carousel/1.webp';
import c2 from '../assets/images/carousel/2.webp';
import c3 from '../assets/images/carousel/3.webp';
import c4 from '../assets/images/carousel/4.webp';
import c5 from '../assets/images/carousel/5.webp';
import c6 from '../assets/images/carousel/6.webp';
import c7 from '../assets/images/carousel/7.webp';
import c8 from '../assets/images/carousel/8.webp';

// Images du portfolio
import p1 from '../assets/images/portfolio/p1.webp';
import p2 from '../assets/images/portfolio/p2.webp';
import p3 from '../assets/images/portfolio/p3.webp';
import p4 from '../assets/images/portfolio/p4.webp';
import p5 from '../assets/images/portfolio/p5.webp';
import p6 from '../assets/images/portfolio/p6.webp';
import p7 from '../assets/images/portfolio/p7.webp';
import p8 from '../assets/images/portfolio/p8.webp';
import p9 from '../assets/images/portfolio/p9.webp';

export const servicesData = [
  {
    id: 'mariage',
    title: 'Mariages',
    subtitle: 'Des préparatifs à la soirée',
    description:
      'Je photographie votre mariage, des préparatifs à la soirée.',
    coverImage: sMariage,
    alt: 'Photographie de mariage, moments magiques et élégants',
    photos: [
      { id: 'm1', src: sMariage, title: 'Célébration et complicité du couple', alt: 'Moment d’émotion lors d’un mariage' },
      { id: 'm2', src: c5, title: 'Alliances et préparatifs délicats', alt: 'Détails des alliances et du ruban de satin' },
      { id: 'm3', src: c2, title: 'Musique et ambiance du vin d’honneur', alt: 'Musiciens en acoustique sous une ombrelle rouge' },
      { id: 'm4', src: p8, title: 'Cocktail et trinque au coucher du soleil', alt: 'Verres de fête qui trinquent près de l’eau' },
      { id: 'm5', src: c6, title: 'Joie des invités et fête', alt: 'Rires et célébrations des mariés et des invités' },
      { id: 'm6', src: p7, title: 'Concert et animation de la soirée', alt: 'Ambiance festive sur scène avec les musiciens' },
      { id: 'm7', src: c1, title: 'Cadre romantique et patrimoine', alt: 'Escalier et vieilles pierres d’un lieu de réception' },
      { id: 'm8', src: p6, title: 'Lumière dorée de fin de journée', alt: 'Coucher de soleil romantique' },
      { id: 'm9', src: p2, title: 'Évasion au bord de l’eau', alt: 'Échappée à deux au bord de la mer' },
      { id: 'm10', src: c8, title: 'Sous le ciel étoilé de la nuit de noces', alt: 'Voie lactée et nuit magique' },
    ],
  },
  {
    id: 'evenement',
    title: 'Événements',
    subtitle: 'Concerts, festivals & soirées privées',
    description:
      'Photos de vos événements privés ou professionnels.',
    coverImage: sEvenement,
    alt: "Reportage photo d'événement, ambiance dynamique et vivante",
    photos: [
      { id: 'e1', src: sEvenement, title: 'Ambiance de soirée événementielle', alt: 'Reportage photo d’événement dynamique' },
      { id: 'e2', src: c7, title: 'Célébration populaire et rassemblement', alt: 'Passage de la flamme et ferveur collective' },
      { id: 'e3', src: c2, title: 'Concert en plein air', alt: 'Duo musical violon et accordéon en direct' },
      { id: 'e4', src: p7, title: 'Scène live et guitares', alt: 'Duo de guitaristes sous les projecteurs' },
      { id: 'e5', src: p9, title: 'Set DJ et jeux de lumière', alt: 'Table de mixage et lumières néon' },
      { id: 'e6', src: c3, title: 'Intensité sportive en direct', alt: 'Action sportive sur le terrain' },
      { id: 'e7', src: p5, title: 'Détermination et performance', alt: 'Athlète en fauteuil avec ballon de basket' },
      { id: 'e8', src: p6, title: 'Festival forain au crépuscule', alt: 'Grande roue sous les teintes orangées du soir' },
      { id: 'e9', src: c6, title: 'Fête des couleurs et explosions de joie', alt: 'Festival de poudres colorées et rires' },
      { id: 'e10', src: p8, title: 'Cocktail et moment convivial', alt: 'Apéritif festif au bord de la piscine' },
    ],
  },
  {
    id: 'immobilier',
    title: 'Immobilier',
    subtitle: 'Maisons, gîtes et commerces',
    description:
      'Des photos pour mettre en valeur votre bien, à vendre ou à louer.',
    coverImage: sImmo,
    alt: 'Photographie immobilière professionnelle pour mettre en valeur un bien',
    photos: [
      { id: 'i1', src: sImmo, title: 'Façade et architecture moderne', alt: 'Mise en valeur d’une propriété contemporaine' },
      { id: 'i2', src: c4, title: 'Villa contemporaine avec piscine et oliviers', alt: 'Maison avec jardin arboré et piscine' },
      { id: 'i3', src: p1, title: 'Piscine à débordement et terrasse', alt: 'Vue panoramique sur la piscine et la maison' },
      { id: 'i4', src: c1, title: 'Maison de caractère et pierres apparentes', alt: 'Charme d’une bâtisse ancienne et d’un viaduc' },
      { id: 'i5', src: p4, title: 'Détails et authenticité des extérieurs', alt: 'Façade en pierres et décor provençal' },
      { id: 'i6', src: p8, title: 'Espace lounge et terrasse aménagée', alt: 'Coin détente extérieur au bord de l’eau' },
      { id: 'i7', src: c2, title: 'Jardin paysager et allées fleuries', alt: 'Aménagement paysager d’une propriété' },
      { id: 'i8', src: p2, title: 'Cadre environnant et proximité maritime', alt: 'Vue sur la côte et les espaces extérieurs' },
      { id: 'i9', src: p6, title: 'Ambiance crépusculaire de la propriété', alt: 'Éclairage extérieur au coucher du soleil' },
      { id: 'i10', src: c8, title: 'Vue nocturne et ciel étoilé', alt: 'Propriété sous la voûte céleste' },
    ],
  },
];
