// Toutes les données et le contenu (en français) du portfolio.
// Les textes proviennent à l'identique de l'ancienne version HTML.

export const navLinks = [
  { id: 'home', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'education', label: 'Formation' },
  { id: 'experience', label: 'Expérience' },
  { id: 'projects', label: 'Projets' },
  { id: 'skills', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
]

export const typedPhrases = [
  'Développeuse Web Full-Stack',
  'Laravel & React Enthusiast',
  'Créatrice de solutions web',
  'Apprenante passionnée',
]

export const stats = [
  { target: 10, suffix: '+', label: 'Projets' },
  { target: 2, label: 'Stages' },
  { target: 2, label: "Ans d'étude" },
]

export const aboutCards = [
  {
    icon: 'code',
    title: 'Languages & Frameworks',
    text: 'HTML, CSS, JavaScript, React.js, PHP, Laravel',
    delay: 0,
  },
  {
    icon: 'graduation',
    title: 'Formation',
    text: 'DUT Génie Informatique — EST Casablanca',
    delay: 100,
  },
  {
    icon: 'layout',
    title: 'Projets réalisés',
    text: '+10 projets full-stack développés',
    delay: 200,
  },
  {
    icon: 'clock',
    title: 'Disponibilité',
    text: 'Ouverte aux opportunités & stages',
    delay: 300,
  },
]

export const education = [
  {
    date: '2025 — 2026',
    title: 'Bootcamp Développement Web Full-Stack et Web Mobile',
    org: 'Simplon Maghreb, Casablanca',
    desc: 'Formation intensive axée sur les technologies modernes du web : React, Laravel.',
    tags: ['React', 'Laravel'],
  },
  {
    date: '2021 — 2023',
    title: 'DUT Génie Informatique',
    org: 'École Supérieure de Technologie (EST), Université Hassan II',
    desc: 'Solides bases en algorithmique, programmation, bases de données et réseaux.',
    tags: ['PHP', 'MySQL', 'UML', 'Java'],
  },
  {
    date: '2021',
    title: 'Baccalauréat Sciences Physiques — Option Français',
    org: 'Lycée Mohammed ElKaghat, Casablanca',
  },
]

export const experiences = [
  {
    icon: 'monitor',
    title: "Stage de fin d'études",
    company: 'MODEP — Département Informatique, Casablanca',
    date: 'Avril — Mai 2024',
    bullets: [
      "Conception et développement d'un portail web complet pour la MODEP : présentation de la mutuelle, actualités, documents utiles et centre d'informations adhérents.",
      "Développement d'un espace prestataires de soins : création de compte, authentification, suivi des dossiers et notifications e-mail.",
    ],
    stack: ['Laravel', 'Angular', 'PHP', 'MySQL', 'UML'],
  },
  {
    icon: 'home',
    title: "Stage d'initiation",
    company: 'Tribunal Administratif — Département Informatique, Casablanca',
    date: 'Août 2022',
    bullets: [
      "Conception du système en UML pour une application web de gestion, numérisation et consultation des jugements.",
      "Création d'interfaces pratiques : authentification, insertion PDF, tableau avec recherche, statistiques et gestion des jugements.",
    ],
    stack: ['PHP', 'MySQL', 'UML'],
  },
]

export const projects = [
  {
    number: '01',
    name: 'Lost & Found',
    featured: true,
    desc: "Application web permettant de déclarer, rechercher et gérer des objets perdus ou trouvés. Les utilisateurs publient des annonces, filtrent les objets et gèrent leurs déclarations. Les admins disposent d'un contrôle total.",
    features: [
      "Déclaration d'objets",
      'Filtrage avancé',
      'Gestion des rôles',
      'Auth sécurisée',
    ],
    stack: ['Laravel', 'React', 'Tailwind', 'MySQL'],
  },
  {
    number: '02',
    name: 'SkillBridge',
    featured: true,
    desc: "Plateforme d'échange de compétences entre utilisateurs sans transaction monétaire. Les membres partagent et apprennent des compétences via un système de crédits innovant.",
    features: ['Système de crédits', 'Chat temps réel', 'Dashboard'],
    stack: ['Laravel', 'React', 'Redux', 'Tailwind'],
  },
  {
    number: '03',
    name: 'Timyo',
    featured: false,
    desc: 'Application web de gestion de rendez-vous — réservation, consultation et annulation en toute simplicité.',
    features: [],
    stack: ['Laravel', 'React', 'Sanctum', 'Tailwind'],
  },
  {
    number: '04',
    name: 'Podcast Finder',
    featured: false,
    desc: 'API RESTful permettant de rechercher, écouter et gérer des podcasts, épisodes et animateurs avec authentification sécurisée.',
    features: [],
    stack: ['Laravel 10', 'JWT', 'Swagger', 'PHPUnit'],
  },
  {
    number: '05',
    name: 'Maroc Digital Hub',
    featured: false,
    desc: "Plateforme connectant startups, investisseurs et utilisateurs pour dynamiser l'écosystème digital marocain.",
    features: [],
    stack: ['React', 'Redux', 'Recharts', 'Tailwind'],
  },
  {
    number: '06',
    name: 'ArtConnect Maroc',
    featured: false,
    desc: 'Plateforme culturelle dédiée à la découverte et au partage du patrimoine artistique marocain.',
    features: [],
    stack: ['React', 'Context API', 'Cloudinary', 'Tailwind'],
  },
]

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML / CSS', icon: 'code' },
      { name: 'JavaScript', icon: 'globe' },
      { name: 'React.js', icon: 'layers' },
      { name: 'Tailwind CSS', icon: 'monitor' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'PHP', icon: 'file' },
      { name: 'Laravel', icon: 'layers' },
      { name: 'API RESTful', icon: 'arrow-right' },
    ],
  },
  {
    category: 'Base de données',
    items: [
      { name: 'MySQL', icon: 'database' },
      { name: 'SQL Server', icon: 'database' },
    ],
  },
  {
    category: 'Outils',
    items: [
      { name: 'Git / GitHub', icon: 'git' },
      { name: 'VS Code', icon: 'layout' },
      { name: 'Postman', icon: 'sun' },
      { name: 'Figma', icon: 'image' },
      { name: 'Jira / Trello', icon: 'calendar' },
      { name: 'UML / Figma', icon: 'star' },
    ],
  },
]

export const contact = {
  email: 'elqadi.salma.928@gmail.com',
  location: 'Casablanca, Maroc 🇲🇦',
  github: 'Salma-ELQADI',
  githubUrl: 'https://github.com/Salma-ELQADI',
}

export const footer = {
  logo: 'Salma EL QADI',
  copy: '© 2026 Salma EL QADI — Tous droits réservés.',
}
