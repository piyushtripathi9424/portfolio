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
    discipline: 'JavaScript and React',
    citadelLink: 'Citadel Link · Spun Westerosi Gold',
    plainSummary: 'Interactive web interfaces and type-safe component architecture',
    description:
      'Fluid component architecture, type-safe UI state, and accessible browser interactions.',
    technologies: ['JavaScript', 'TypeScript', 'React'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
  {
    id: 'attunement',
    name: 'Attunement',
    discipline: 'Backend Development and APIs',
    citadelLink: 'Citadel Link · Dragonglass Hearth',
    plainSummary: 'REST services, data persistence, and server engineering',
    description:
      'RESTful services, authentication workflows, database modeling, and external API integration.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'SQL'],
    linkedProjectIds: [],
  },
  {
    id: 'endurance',
    name: 'Endurance',
    discipline: 'Git, GitHub, Docker',
    citadelLink: 'Citadel Link · Black Iron Wall',
    plainSummary: 'Version control, containerized workflows, and release hygiene',
    description:
      'Holding the wall through clean Git history, reproducible containers, and release discipline.',
    technologies: ['Git', 'GitHub', 'Docker'],
    linkedProjectIds: [],
    linksToCovenants: true,
  },
  {
    id: 'faith',
    name: 'Faith',
    discipline: 'Open Source Collaboration',
    citadelLink: 'Citadel Link · Oath & Small Council',
    plainSummary: 'Pull requests, peer reviews, and upstream community collaboration',
    description:
      'Keeping the oath across public repositories by shipping upstream fixes, reviewing peer code, and aiding maintainers.',
    technologies: ['Git', 'GitHub', 'TypeScript', 'React'],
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
    'Node.js',
    'Express.js',
    'MongoDB',
    'SQL',
    'Git',
    'GitHub',
    'Docker',
  ],
  items,
};
