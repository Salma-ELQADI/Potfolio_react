// English translations.

export default {
  meta: {
    name: 'English',
    shortName: 'EN',
    title: 'Salma EL QADI | Junior Full-Stack Web Developer',
  },

  nav: {
    home: 'Home',
    about: 'About',
    education: 'Education',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
    menu: 'Open menu',
    close: 'Close menu',
    theme: 'Toggle theme',
    language: 'Choose language',
    backToTop: 'Back to top',
    github: 'GitHub',
  },

  hero: {
    greeting: 'Hello, I am',
    typed: [
      'Full-Stack Web Developer',
      'Laravel & React Enthusiast',
      'Web solutions builder',
      'Passionate learner',
    ],
    desc: [
      'Passionate about web development, I build high-performing and scalable applications with ',
      { text: 'Laravel', strong: true },
      ', ',
      { text: 'React', strong: true },
      ' and ',
      { text: 'MySQL', strong: true },
      '. I enjoy learning and solving real-world problems.',
    ],
    badge: 'Available',
    stats: [
      { target: 10, suffix: '+', label: 'Projects' },
      { target: 2, suffix: '', label: 'Internships' },
      { target: 3, suffix: '', label: 'Years of study' },
    ],
    buttons: {
      cv: 'Download my CV',
      contact: 'Contact me',
    },
    scroll: 'Scroll',
  },

  about: {
    tag: 'Who am I?',
    titleA: 'About',
    titleB: 'me',
    paragraphs: [
      [
        'Junior Full-Stack Web Developer specializing in ',
        { text: 'Laravel', strong: true },
        ', ',
        { text: 'React', strong: true },
        ' and ',
        { text: 'PHP', strong: true },
        '. Driven by a passion for creating modern, clean and effective web solutions.',
      ],
      [
        'Always learning, I enjoy tackling technical challenges and contributing to projects that have a real impact. I combine technical rigour with a sense of design to deliver quality products.',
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
        title: 'Education',
        text: 'DUT in Computer Science — EST Casablanca',
      },
      {
        icon: 'layout',
        title: 'Projects built',
        text: '+10 full-stack projects developed',
      },
      {
        icon: 'clock',
        title: 'Availability',
        text: 'Open to opportunities & internships',
      },
    ],
    cta: "Let's work together",
  },

  education: {
    tag: 'My journey',
    titleA: 'Educa',
    titleB: 'tion',
    items: [
      {
        date: '2026 — 2027',
        title: 'DBT — Bachelor of Technology Degree',
        org: 'ESTC — École Supérieure de Technologie de Casablanca (Hassan II University of Casablanca)',
        desc: 'Field: Application Development and Artificial Intelligence',
        tags: [],
      },
      {
        date: 'May 2026 — Present',
        title: 'Full-Stack Web Development Bootcamp — MERN',
        org: 'Wings By Digital, Jadara Foundation — Casablanca',
        desc: '',
        tags: [],
      },
      {
        date: 'July 2025 — January 2026',
        title: 'Full-Stack Web & Mobile Development Bootcamp',
        org: 'Simplon Maghreb, Casablanca',
        desc: 'Intensive training focused on modern web technologies: React, Laravel.',
        tags: ['React', 'Laravel'],
      },
      {
        date: '2021 — 2023',
        title: 'DUT in Computer Science',
        org: 'École Supérieure de Technologie (EST), Hassan II University',
        desc: 'Strong foundations in algorithms, programming, databases and networking.',
        tags: ['PHP', 'MySQL', 'UML', 'Java'],
      },
      {
        date: '2021',
        title: 'Baccalaureate in Physical Sciences — French Option',
        org: 'Mohammed ElKaghat High School, Casablanca',
        desc: '',
        tags: [],
      },
    ],
  },

  experience: {
    tag: 'My experience',
    titleA: 'Work',
    titleB: ' experience',
    items: [
      {
        icon: 'monitor',
        title: 'End-of-studies internship',
        company: 'MODEP — IT Department, Casablanca',
        date: 'April — May 2023',
        bullets: [
          'Designed and developed a complete web portal for MODEP: mutual society presentation, news, useful documents and a member information centre.',
          'Developed a healthcare providers\' portal: account creation, authentication, file tracking and email notifications.',
        ],
        stack: ['Laravel', 'Angular', 'PHP', 'MySQL', 'UML'],
      },
      {
        icon: 'home',
        title: 'Initiation internship',
        company: 'Administrative Court — IT Department, Casablanca',
        date: 'August 2022',
        bullets: [
          'Designed the UML system for a web application to manage, digitize and consult court judgments.',
          'Built practical interfaces: authentication, PDF insertion, searchable table, statistics and judgment management.',
        ],
        stack: ['PHP', 'MySQL', 'UML'],
      },
    ],
  },

  projects: {
    tag: 'What I have built',
    titleA: 'My',
    titleB: ' projects',
    imageAlt: 'Project preview',
    actions: {
      github: 'GitHub',
      demo: 'Live Demo',
    },
    items: [
      {
        number: '01',
        name: 'Lost & Found',
        desc: 'Web application to report, search and manage lost or found items. Users publish listings, filter items and manage their declarations. Admins have full control.',
      },
      {
        number: '02',
        name: 'SkillBridge',
        desc: 'Skills exchange platform between users without any monetary transaction. Members share and learn skills through an innovative credit system.',
      },
      {
        number: '03',
        name: 'Timyo',
        desc: 'Appointment management web app — book, view and cancel appointments with ease.',
      },
      {
        number: '04',
        name: 'Podcast Finder',
        desc: 'RESTful API to search, listen and manage podcasts, episodes and hosts with secure authentication.',
      },
      {
        number: '05',
        name: 'Maroc Digital Hub',
        desc: 'Platform connecting startups, investors and users to boost the Moroccan digital ecosystem.',
      },
      {
        number: '06',
        name: 'ArtConnect Maroc',
        desc: 'Cultural platform dedicated to discovering and sharing Moroccan artistic heritage.',
      },
    ],
  },

  skills: {
    tag: 'My toolkit',
    titleA: 'Tech',
    titleB: ' skills',
    technologyCount: 'Technologies',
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
          { name: 'RESTful API', icon: 'api' },
        ],
      },
      {
        category: 'Databases',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'SQL Server', icon: 'sqlserver' },
        ],
      },
      {
        category: 'Tools',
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
    contributions: 'Contributions in the last year',
    visit: 'View my GitHub profile',
    legend: {
      less: 'Less',
      more: 'More',
    },
    projectsTitle: 'Recent GitHub Projects',
    noDescription: 'No description provided.',
  },

  contact: {
    tag: "Let's get in touch",
    titleA: 'Con',
    titleB: 'tact me',
    intro:
      'Have a project in mind or an opportunity to share? I would love to chat with you!',
    labels: {
      email: 'Email',
      location: 'Location',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    location: 'Casablanca, Morocco 🇲🇦',
    form: {
      name: 'Your name',
      email: 'Your email',
      subject: 'Subject',
      message: 'Your message',
      namePlaceholder: 'e.g. John Smith',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: 'Subject of your message',
      messagePlaceholder: 'Describe your project or opportunity…',
      submit: 'Send message',
      sending: 'Sending…',
      validation: {
        nameRequired: 'Please enter your name.',
        nameTooShort: 'Your name must be at least 2 characters long.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject.',
        subjectTooShort: 'Subject must be at least 3 characters long.',
        messageRequired: 'Please write your message.',
        messageTooShort: 'Your message must be at least 10 characters long.',
        botBlocked: 'Your submission was rejected automatically.',
        unexpected: 'An unexpected error occurred.',
      },
      success:
        'Thank you! Your message has been sent successfully — I will reply shortly.',
      error:
        'Sorry, something went wrong while sending your message. Please try again in a moment.',
      notConfigured:
        'The contact form is not yet configured for email delivery. Please set up EmailJS or FormSubmit (see README).',
      honeypotHint: 'Leave this field empty',
    },
  },

  footer: {
    logo: 'Salma EL QADI',
    copy: '© 2026 Salma EL QADI — All rights reserved.',
    madeWith: 'Designed and built with passion.',
  },
}