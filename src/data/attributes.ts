import type { AttributeItem } from '../types/portfolio';

const items: AttributeItem[] = [
  {
    id: 'intelligence',
    name: 'Algorithms',
    discipline: 'Data Structures & Problem Solving',
    citadelLink: 'Track 01 · CS Core',
    plainSummary: 'Problem solving, algorithmic efficiency, and core CS fundamentals',
    description:
      'Consistent problem solving across trees, graphs, dynamic programming, greedy optimization, and time-space tradeoffs in competitive arenas.',
    technologies: ['C++', 'Python'],
    linkedProjectIds: [],
  },
  {
    id: 'strength',
    name: 'Systems',
    discipline: 'C++ & Deterministic Logic',
    citadelLink: 'Track 02 · Low-Level Craft',
    plainSummary: 'Structured debugging and competitive algorithmic discipline',
    description:
      'Structured systems thinking, pointer discipline, and fast deterministic execution under tight runtime limits.',
    technologies: ['C++', 'Python'],
    linkedProjectIds: [],
  },
  {
    id: 'dexterity',
    name: 'Frontend',
    discipline: 'React, TypeScript & Motion',
    citadelLink: 'Track 03 · Interactive UI',
    plainSummary: 'Type-safe React SPAs, Tailwind CSS, Framer Motion & Recharts',
    description:
      'Crafting fluid React.js SPAs, scalable Tailwind CSS design systems, GPU-composited Motion transitions, Three.js scenes, and Recharts dashboards.',
    technologies: ['JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    linkedProjectIds: ['darpex', 'vinayak-portfolio', 'ssgu-machinery'],
    linksToCovenants: true,
  },
  {
    id: 'attunement',
    name: 'Backend',
    discipline: 'APIs, Auth & Databases',
    citadelLink: 'Track 04 · Persistence & Security',
    plainSummary: 'RESTful APIs, JWT & Google auth, RBAC, PostgreSQL & MongoDB',
    description:
      'Designing Node.js and Express.js REST APIs, custom JWT + Google authentication, role-based access control (RBAC), Supabase (PostgreSQL), and MongoDB.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'MongoDB', 'JWT & RBAC'],
    linkedProjectIds: ['darpex'],
  },
  {
    id: 'endurance',
    name: 'Infrastructure',
    discipline: 'DevTools, Docker & Deploys',
    citadelLink: 'Track 05 · Shipping & Reliability',
    plainSummary: 'Git, Docker, Vite builds, Render Blueprints, Vercel & UptimeRobot',
    description:
      'Automating Git workflows, Docker containers, Vite bundling, Render Blueprints, Vercel edge deployments, and continuous UptimeRobot monitoring.',
    technologies: ['Git', 'GitHub', 'Docker', 'Vite', 'Render', 'Vercel', 'UptimeRobot'],
    linkedProjectIds: ['darpex', 'vinayak-portfolio', 'ssgu-machinery'],
    linksToCovenants: true,
  },
  {
    id: 'faith',
    name: 'Maintainership',
    discipline: 'Open Source · CNCF & Ecosystem',
    citadelLink: 'Track 06 · Upstream Stewardship',
    plainSummary: 'Maintainer across Meshery (CNCF), Layer5 & Blowhorn AI',
    description:
      'Reviewing 50+ pull requests, triaging issues, and shipping upstream fixes across Meshery (CNCF), Layer5, and Blowhorn AI.',
    technologies: ['Git', 'GitHub', 'Docker', 'TypeScript', 'React'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
];

export const attributesData = {
  label: '03 · Technical Capabilities',
  heading: 'CORE DISCIPLINES & STACK',
  intro:
    'Explore each engineering discipline or filter directly by technology to inspect live production usage and open-source focus.',
  inventoryHeading: 'Production Technology Inventory',
  inventory: [
    'C++',
    'Python',
    'JavaScript',
    'TypeScript',
    'React',
    'Tailwind CSS',
    'Framer Motion',
    'Recharts',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'Supabase',
    'MongoDB',
    'JWT & RBAC',
    'Git',
    'GitHub',
    'Docker',
    'Vite',
    'Render',
    'Vercel',
    'UptimeRobot',
  ],
  items,
};
