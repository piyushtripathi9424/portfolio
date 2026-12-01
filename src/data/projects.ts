import type { RelicProject } from '../types/portfolio';

const items: RelicProject[] = [
  {
    id: 'darpex',
    name: 'Darpex: Automotive Detailing Studio',
    realmTag: 'Commission 01 · SaaS Platform',
    motif: 'forge anvil',
    badgeLabel: 'Live Build',
    isDummySlot: false,
    description:
      'Full-stack car detailing and service booking platform with separate Customer and Admin portals, custom JWT + Google sign-in, RBAC, and live bay tracking.',
    highlights: [
      'Custom JWT auth & Google sign-in with role-based access control (RBAC)',
      'PostgreSQL virtual garage, vehicle uploads & live bay status tracking',
      'Admin analytics (Recharts) on a Render Blueprint (render.yaml) + UptimeRobot',
    ],
    technologies: ['React 19', 'TypeScript', 'Express 5', 'Supabase', 'Tailwind CSS'],
    repoUrl: 'https://github.com/piyushtripathi9424/Darpex',
    liveUrl: 'https://darpex.onrender.com/',
    imageBasePath: '/images/relics/darpex-studio',
    imageAlt:
      'Stylized twilight sky-bay automotive detailing platform illuminating an obsidian coupe with turquoise and lime light beams',
    artifactNotes:
      'Engineered client SPA and Express 5 REST API served via a single Render Blueprint (render.yaml), paired with PostgreSQL schema, Recharts analytics, and UptimeRobot checks.',
  },
  {
    id: 'vinayak-portfolio',
    name: 'Vinayak Pandey: Visual Studio',
    realmTag: 'Commission 02 · Creator Studio',
    motif: "watchman's lens",
    badgeLabel: 'Live Build',
    isDummySlot: false,
    description:
      'Multi-page creator portfolio for visual strategist Vinayak Pandey built with React Router 7, Framer Motion animations, poster gallery, custom cursor, and pricing flow.',
    highlights: [
      'Thumbnail Showcase, Poster Work galleries & interactive lightbox views',
      'Custom cursor, Framer Motion choreography & Light/Dark theme toggle',
      'Express 4 static server with dotenv, tsc --noEmit & Vercel Speed Insights',
    ],
    technologies: ['React 19', 'TypeScript', 'Vite 6', 'Tailwind 4', 'Express 4'],
    repoUrl: 'https://github.com/piyushtripathi9424/vinayak-portfolio',
    liveUrl: 'https://vinayak-portfolio-sandy.vercel.app/',
    imageBasePath: '/images/relics/vinayak-studio',
    imageAlt:
      'Cool twilight editorial design desk featuring geometric wireframe monitor and optical glass prism reflections',
    artifactNotes:
      'Delivered multi-page React 19 + Vite 6 production build served by Express 4 with dotenv config, strict tsc --noEmit verification, and Vercel Speed Insights monitoring.',
  },
  {
    id: 'ssgu-machinery',
    name: 'SSGU Machinery: Industrial Platform',
    realmTag: 'Commission 03 · Manufacturing',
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
      'Brushed stainless steel automated industrial conveyor and machining assembly inside a twilight cerulean foundry bay',
    artifactNotes:
      'Built a hash-routed modular SPA with structured machinery catalog datasets, responsive multi-view pages, Lenis smooth scroll, and Render static rewrite rules.',
  },
];

export const projectsData = {
  label: '04 · Shipped Client Commissions',
  heading: 'FEATURED WORK',
  intro:
    'Production web applications designed, engineered, and shipped end-to-end for real clients with live deployments and verifiable repositories.',
  items,
};
