// Static, non-translatable project data. Descriptions are localized
// in src/i18n/ (matched by `number`). Repo + demo links come from the
// real public GitHub repositories of Salma-ELQADI (GitHub API) — nothing fabricated.

import lostFound from '../assets/projects/lost-found.svg'
import skillbridge from '../assets/projects/skillbridge.svg'
import timyo from '../assets/projects/timyo.svg'
import podcastFinder from '../assets/projects/podcast-finder.svg'
import marocDigitalHub from '../assets/projects/maroc-digital-hub.svg'
import artconnect from '../assets/projects/artconnect.svg'

export const projects = [
  {
    number: '01',
    name: 'Lost & Found',
    image: lostFound,
    stack: [
      { label: 'Laravel', icon: 'laravel' },
      { label: 'React', icon: 'react' },
      { label: 'Tailwind', icon: 'tailwind' },
      { label: 'MySQL', icon: 'mysql' },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/Lost-Found',
    demoUrl: null,
  },
  {
    number: '02',
    name: 'SkillBridge',
    image: skillbridge,
    stack: [
      { label: 'Laravel', icon: 'laravel' },
      { label: 'React', icon: 'react' },
      { label: 'Redux', icon: 'redux' },
      { label: 'Tailwind', icon: 'tailwind' },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/SkillBridge',
    demoUrl: null,
  },
  {
    number: '03',
    name: 'Timyo',
    image: timyo,
    stack: [
      { label: 'Laravel', icon: 'laravel' },
      { label: 'React', icon: 'react' },
      { label: 'Sanctum', icon: null },
      { label: 'Tailwind', icon: 'tailwind' },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/Timyo',
    demoUrl: null,
  },
  {
    number: '04',
    name: 'Podcast Finder',
    image: podcastFinder,
    stack: [
      { label: 'Laravel 10', icon: 'laravel' },
      { label: 'JWT', icon: null },
      { label: 'Swagger', icon: 'swagger' },
      { label: 'PHPUnit', icon: null },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/Podcast-Finder',
    demoUrl: null,
  },
  {
    number: '05',
    name: 'Maroc Digital Hub',
    image: marocDigitalHub,
    stack: [
      { label: 'React', icon: 'react' },
      { label: 'Redux', icon: 'redux' },
      { label: 'Recharts', icon: null },
      { label: 'Tailwind', icon: 'tailwind' },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/Maroc-Digital-Hub',
    demoUrl: 'https://maroc-digital-hub.vercel.app',
  },
  {
    number: '06',
    name: 'ArtConnect Maroc',
    image: artconnect,
    stack: [
      { label: 'React', icon: 'react' },
      { label: 'Context API', icon: null },
      { label: 'Cloudinary', icon: 'cloudinary' },
      { label: 'Tailwind', icon: 'tailwind' },
    ],
    githubUrl: 'https://github.com/Salma-ELQADI/art_connect',
    demoUrl: 'https://art-connect-mu.vercel.app',
  },
]