// French translations — source language of the portfolio content.

export default {
  meta: {
    name: 'Français',
    shortName: 'FR',
    title: 'Salma EL QADI | Développeuse Web Full-Stack Junior',
  },

  nav: {
    home: 'Accueil',
    about: 'À propos',
    education: 'Formation',
    experience: 'Expérience',
    projects: 'Projets',
    skills: 'Compétences',
    contact: 'Contact',
    menu: 'Ouvrir le menu',
    close: 'Fermer le menu',
    theme: 'Changer de thème',
    language: 'Choisir la langue',
    backToTop: 'Retour en haut',
    github: 'GitHub',
  },

  hero: {
    greeting: 'Bonjour, je suis',
    typed: [
      'Développeuse Web Full-Stack',
      'Laravel & React Enthusiast',
      'Créatrice de solutions web',
      'Apprenante passionnée',
    ],
    desc: [
      'Passionnée par le développement web, je crée des applications performantes et évolutives avec ',
      { text: 'Laravel', strong: true },
      ', ',
      { text: 'React', strong: true },
      ' et ',
      { text: 'MySQL', strong: true },
      ". J'aime apprendre et résoudre des problèmes concrets.",
    ],
    badge: 'Disponible',
    stats: [
      { target: 10, suffix: '+', label: 'Projets' },
      { target: 2, suffix: '', label: 'Stages' },
      { target: 3, suffix: '', label: "Ans d'étude" },
    ],
    buttons: {
      cv: 'Télécharger mon CV',
      contact: 'Me contacter',
    },
    scroll: 'Scroll',
  },

  about: {
    tag: 'Qui suis-je ?',
    titleA: 'À propos',
    titleB: 'de moi',
    paragraphs: [
      [
        'Développeuse Web Full-Stack Junior spécialisée en ',
        { text: 'Laravel', strong: true },
        ', ',
        { text: 'React', strong: true },
        ' et ',
        { text: 'PHP', strong: true },
        '. Je suis motivée par la création de solutions web modernes, propres et efficaces.',
      ],
      [
        "Toujours en apprentissage, j'aime relever des défis techniques et contribuer à des projets qui ont un impact réel. Je combine rigueur technique et sens du design pour livrer des produits de qualité.",
      ],
    ],
    cards: [
      {
        icon: 'code',
        title: 'Languages & Frameworks',
        text: 'HTML, CSS, JavaScript, React.js, PHP, Laravel',
      },
      {
        icon: 'graduation',
        title: 'Formation',
        text: 'DUT Génie Informatique — EST Casablanca',
      },
      {
        icon: 'layout',
        title: 'Projets réalisés',
        text: '+10 projets full-stack développés',
      },
      {
        icon: 'clock',
        title: 'Disponibilité',
        text: 'Ouverte aux opportunités & stages',
      },
    ],
    cta: 'Travaillons ensemble',
  },

  education: {
    tag: 'Mon parcours',
    titleA: 'Forma',
    titleB: 'tion',
    items: [
      {
        date: '2026 — 2027',
        title: 'DBT — Diplôme de Bachelor en Technologie',
        org: 'ESTC — École Supérieure de Technologie de Casablanca (Université Hassan II de Casablanca)',
        desc: 'Filière : Développement d’Applications et Intelligence Artificielle',
        tags: [],
      },
      {
        date: 'Mai 2026 — Présent',
        title: 'Bootcamp Développement Web Full-Stack — MERN',
        org: 'Wings By Digital, Fondation Jadara — Casablanca',
        desc: '',
        tags: [],
      },
      {
        date: 'Juillet 2025 — Janvier 2026',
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
        desc: '',
        tags: [],
      },
    ],
  },

  experience: {
    tag: 'Mon vécu',
    titleA: 'Expé',
    titleB: 'rience',
    items: [
      {
        icon: 'monitor',
        title: "Stage de fin d'études",
        company: 'MODEP — Département Informatique, Casablanca',
        date: 'Avril — Mai 2023',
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
    ],
  },

  projects: {
    tag: "Ce que j'ai construit",
    titleA: 'Mes',
    titleB: 'projets',
    imageAlt: 'Aperçu du projet',
    actions: {
      github: 'GitHub',
      demo: 'Voir la démo',
    },
    items: [
      {
        number: '01',
        name: 'Lost & Found',
        desc: "Application web permettant de déclarer, rechercher et gérer des objets perdus ou trouvés. Les utilisateurs publient des annonces, filtrent les objets et gèrent leurs déclarations. Les admins disposent d'un contrôle total.",
      },
      {
        number: '02',
        name: 'SkillBridge',
        desc: "Plateforme d'échange de compétences entre utilisateurs sans transaction monétaire. Les membres partagent et apprennent des compétences via un système de crédits innovant.",
      },
      {
        number: '03',
        name: 'Timyo',
        desc: 'Application web de gestion de rendez-vous — réservation, consultation et annulation en toute simplicité.',
      },
      {
        number: '04',
        name: 'Podcast Finder',
        desc: 'API RESTful permettant de rechercher, écouter et gérer des podcasts, épisodes et animateurs avec authentification sécurisée.',
      },
      {
        number: '05',
        name: 'Maroc Digital Hub',
        desc: "Plateforme connectant startups, investisseurs et utilisateurs pour dynamiser l'écosystème digital marocain.",
      },
      {
        number: '06',
        name: 'ArtConnect Maroc',
        desc: 'Plateforme culturelle dédiée à la découverte et au partage du patrimoine artistique marocain.',
      },
    ],
  },

  skills: {
    tag: 'Mon arsenal',
    titleA: 'Compé',
    titleB: 'tences',
    technologyCount: 'technologies',
    categories: [
      {
        category: 'Frontend',
        items: [
          { name: 'HTML / CSS', icon: 'html5' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'React.js', icon: 'react' },
          { name: 'Tailwind CSS', icon: 'tailwind' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { name: 'PHP', icon: 'php' },
          { name: 'Laravel', icon: 'laravel' },
          { name: 'API RESTful', icon: 'api' },
        ],
      },
      {
        category: 'Base de données',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'SQL Server', icon: 'sqlserver' },
        ],
      },
      {
        category: 'Outils',
        items: [
          { name: 'Git / GitHub', icon: 'github' },
          { name: 'VS Code', icon: 'vscode' },
          { name: 'Postman', icon: 'postman' },
          { name: 'Figma', icon: 'figma' },
          { name: 'Jira / Trello', icon: 'jira' },
          { name: 'UML', icon: 'uml' },
        ],
      },
    ],
  },

  github: {
    tag: 'GitHub',
    titleA: 'Git',
    titleB: 'Hub',
    contributions: 'Contributions au cours de la dernière année',
    visit: 'Visiter mon profil GitHub',
    legend: {
      less: 'Moins',
      more: 'Plus',
    },
    projectsTitle: 'Projets GitHub récents',
    noDescription: 'Aucune description fournie.',
  },

  contact: {
    tag: 'Restons en contact',
    titleA: 'Contac',
    titleB: 'tez-moi',
    intro:
      "Vous avez un projet en tête ou une opportunité à partager ? Je serais ravie d'échanger avec vous !",
    labels: {
      email: 'Email',
      location: 'Localisation',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    location: 'Casablanca, Maroc 🇲🇦',
    form: {
      name: 'Votre nom',
      email: 'Votre email',
      subject: 'Objet',
      message: 'Votre message',
      namePlaceholder: 'Ex. Amine Rami',
      emailPlaceholder: 'vous@exemple.com',
      subjectPlaceholder: 'Objet de votre message',
      messagePlaceholder: 'Décrivez votre projet ou votre opportunité…',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
      validation: {
        nameRequired: 'Veuillez entrer votre nom.',
        nameTooShort: 'Votre nom doit contenir au moins 2 caractères.',
        emailRequired: "Veuillez entrer votre adresse e-mail.",
        emailInvalid: "Veuillez entrer une adresse e-mail valide.",
        subjectRequired: "Veuillez entrer un objet.",
        subjectTooShort: "L'objet doit contenir au moins 3 caractères.",
        messageRequired: 'Veuillez écrire votre message.',
        messageTooShort: 'Votre message doit contenir au moins 10 caractères.',
        botBlocked: 'Votre message a été rejeté automatiquement.',
        unexpected: 'Une erreur inattendue est survenue.',
      },
      success:
        'Merci ! Votre message a bien été envoyé, je vous répondrai rapidement.',
      error:
        "Désolé, une erreur est survenue lors de l'envoi. Veuillez réessayer dans quelques instants.",
      notConfigured:
        "Le formulaire n'est pas encore configuré pour l'envoi d'e-mails. Veuillez configurer EmailJS ou FormSubmit (voir README).",
      honeypotHint: 'Laisser ce champ vide',
    },
  },

  footer: {
    logo: 'Salma EL QADI',
    copy: '© 2026 Salma EL QADI — Tous droits réservés.',
    madeWith: 'Conçu et développé avec passion.',
  },
}