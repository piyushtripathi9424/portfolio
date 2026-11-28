import type { RelicProject } from '../types/portfolio';

const items: RelicProject[] = [
  {
    id: 'darpex',
    name: 'Darpex: Automotive Detailing Studio',
    realmTag: 'Commission I · Bay',
    motif: 'forge anvil',
    badgeLabel: 'Live Build',
    isDummySlot: false,
    description:
      'Full-stack detailing, ceramic coating (9H/10H), PPF armor, and modification platform engineered with interactive booking and customer portal flows.',
    highlights: [
      'Service catalog & studio booking flow across 8 treatments',
      'Express TypeScript API with Zod validation & Supabase DB',
      'Smooth Lenis/Motion scroll paired with dark luxury UI',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Supabase'],
    repoUrl: 'https://github.com/piyushtripathi9424/Darpex',
    liveUrl: 'https://darpex.onrender.com/',
    imageBasePath: '/images/relics/darpex-studio',
    imageAlt:
      'Gleaming black luxury sports coupe inside a dark stone detailing atelier lit by warm amber overhead strip lights',
    artifactNotes:
      'Architected the client SPA and companion TypeScript Express backend (config, controllers, middleware, routes) with Zod validation and Supabase integration.',
  },
  {
    id: 'vinayak-portfolio',
    name: 'Vinayak Pandey: Visual Studio',
    realmTag: 'Commission II · Studio',
    motif: "watchman's lens",
    badgeLabel: 'Live Build',
    isDummySlot: false,
    description:
      'Interactive creator portfolio delivered for visual strategist Vinayak Pandey, spotlighting Thumbnail Showcase & Poster galleries, pricing, and inquiry flow.',
    highlights: [
      'Thumbnail Showcase & Poster Work galleries with lightbox',
      'Growth metrics story, workflow stages & pricing presentation',
      'Light/Dark theme toggle, React Router & Vercel Analytics',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Router', 'Motion'],
    repoUrl: 'https://github.com/piyushtripathi9424/vinayak-portfolio',
    liveUrl: 'https://vinayak-portfolio-sandy.vercel.app/',
    imageBasePath: '/images/relics/vinayak-studio',
    imageAlt:
      'Dark editorial visual direction studio desk with amber lighting, geometric grids, and optical prism framing',
    artifactNotes:
      'Delivered responsive Vite + React TypeScript architecture with dedicated artwork views, Motion transitions, theme switcher, and production deployment.',
  },
  {
    id: 'ssgu-machinery',
    name: 'SSGU Machinery: Industrial Platform',
    realmTag: 'Commission III · Foundry',
    motif: 'iron press',
    badgeLabel: 'Live Build',
    isDummySlot: false,
    description:
      'Commercial platform for ISO 9001:2015 manufacturer Shri Shakti Grah Udyog (Satna, M.P.), showcasing 105+ machinery models and direct RFQ quotation flows.',
    highlights: [
      'Interactive production-line switcher & 105+ model catalog across 4 categories',
      'Hash-routed SPA with Vite, modular ES JS, Tailwind CSS & Lenis smooth scroll',
      'Factory video trials, certifications gallery & WhatsApp/email RFQ dispatch',
    ],
    technologies: ['Vite', 'JavaScript', 'Tailwind CSS', 'Lenis', 'Render'],
    repoUrl: 'https://github.com/piyushtripathi9424/ssgu-machinery',
    liveUrl: 'https://ssgu-machinery.onrender.com/',
    imageBasePath: '/images/relics/ssgu-forge',
    imageAlt:
      'Brushed stainless steel automatic industrial roller and conveyor line inside a dark stone foundry bay lit by warm amber ceiling light strips',
    artifactNotes:
      'Built a hash-routed modular SPA with structured machinery catalog datasets, responsive multi-view pages, Lenis smooth scroll, and Render static rewrite rules.',
  },
];

export const projectsData = {
  label: 'Delivered Client Commissions',
  heading: 'RELICS OF THE JOURNEY',
  intro:
    'Production web applications designed, engineered, and shipped end-to-end for real clients with live deployments and verifiable repositories.',
  items,
};
