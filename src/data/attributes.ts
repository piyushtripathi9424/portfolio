import type { AttributeItem } from '../types/portfolio';

const items: AttributeItem[] = [
  {
    id: 'intelligence',
    name: 'Intelligence',
    discipline: 'Data Structures & Algorithms',
    citadelLink: 'Citadel Link · Valyrian Steel',
    plainSummary: 'Problem solving, algorithmic efficiency, and core CS fundamentals',
    description:
      'Night’s Watch vigilance over trees, graphs, dynamic programming, and time-space tradeoffs.',
    technologies: ['C++', 'Python'],
    linkedProjectIds: [],
  },
  {
    id: 'strength',
    name: 'Strength',
    discipline: 'C++ and Problem Solving',
    citadelLink: 'Citadel Link · Forged Northern Iron',
    plainSummary: 'Structured debugging and competitive algorithmic discipline',
    description:
      'Unbroken resolve in systems thinking and deterministic execution under strict constraints.',
    technologies: ['C++', 'Python'],
    linkedProjectIds: [],
  },
  {
    id: 'dexterity',
    name: 'Dexterity',
    discipline: 'Frontend · React, TypeScript & Motion',
    citadelLink: 'Citadel Link · Spun Westerosi Gold',
    plainSummary: 'Type-safe React SPAs, Tailwind CSS, Framer Motion & Recharts',
    description:
      'Fluid React.js interfaces, Tailwind CSS design systems, Framer Motion choreography, and Recharts analytics dashboards.',
    technologies: ['JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
  {
    id: 'attunement',
    name: 'Attunement',
    discipline: 'Backend, Auth & Databases',
    citadelLink: 'Citadel Link · Dragonglass Hearth',
    plainSummary: 'RESTful APIs, JWT & Google auth, RBAC, PostgreSQL & MongoDB',
    description:
      'Designing Node.js and Express.js REST APIs, custom JWT + Google authentication, role-based access control (RBAC), Supabase (PostgreSQL), and MongoDB.',
    technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'MongoDB', 'JWT & RBAC'],
    linkedProjectIds: [],
  },
  {
    id: 'endurance',
    name: 'Endurance',
    discipline: 'DevTools, Docker & Cloud Deploys',
    citadelLink: 'Citadel Link · Black Iron Wall',
    plainSummary: 'Git, Docker, Vite builds, Render Blueprints, Vercel & UptimeRobot',
    description:
      'Holding the wall through Git workflows, Docker containers, Vite builds, Render Blueprints, Vercel deployments, and UptimeRobot monitoring.',
    technologies: ['Git', 'GitHub', 'Docker', 'Vite', 'Render', 'Vercel', 'UptimeRobot'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
  {
    id: 'faith',
    name: 'Faith',
    discipline: 'Open Source Maintainership · CNCF',
    citadelLink: 'Citadel Link · Oath & Small Council',
    plainSummary: 'Maintainer across Meshery (CNCF), Layer5 & Blowhorn AI',
    description:
      'Reviewing 50+ pull requests, triaging issues, and shipping upstream fixes across Meshery (CNCF), Layer5, and Blowhorn AI.',
    technologies: ['Git', 'GitHub', 'Docker', 'TypeScript', 'React'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
];

export const attributesData = {
  label: 'Maester’s Chain & Skills',
  heading: 'ATTRIBUTES OF THE BEARER',
  intro:
    'Like Maester links forged at the Citadel, each sigil binds a distinct discipline. Select any attribute or tool below to trace its craft.',
  inventoryHeading: 'Carried Inventory · Forged Links',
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
