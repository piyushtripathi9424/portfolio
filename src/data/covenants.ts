import type { ContributionHighlight, CovenantFaction } from '../types/portfolio';

const factions: CovenantFaction[] = [
  {
    id: 'meshery',
    name: 'Meshery',
    bannerTag: 'Allied House · Cloud Native',
    roleTitle: 'Cloud Native Management Ecosystem',
    summary:
      'Shipping UI fixes, metrics routing updates, catalog filter layouts, and JSON schema enhancements across Meshery repositories.',
    githubUrl: 'https://github.com/meshery',
    emblemBasePath: '/images/covenants/meshery-seal',
    emblemAlt: 'Meshery official mark forged into a dark obsidian and antique gold royal seal',
  },
  {
    id: 'layer5',
    name: 'Layer5',
    bannerTag: 'Allied House · Community & Docs',
    roleTitle: 'Infrastructure & Community Platforms',
    summary:
      'Resolving responsive layout defects, SVG dark/light theme visibility, accessibility bugs, and documentation navigation across Layer5 platforms.',
    githubUrl: 'https://github.com/layer5io',
    emblemBasePath: '/images/covenants/layer5-seal',
    emblemAlt: 'Layer5 official emblem forged into a dark obsidian and antique gold royal seal',
  },
  {
    id: 'blowhorn',
    name: 'Blowhorn',
    bannerTag: 'Allied House · Agentic AI',
    roleTitle: 'AI-Native Agentic Workflows',
    summary:
      'Contributing repository structure, CI workflows, governance templates, and reusable agentic skills inside the Blowhorn organization.',
    githubUrl: 'https://github.com/blowhorn-ai',
    websiteUrl: 'https://blowhorn.ai',
    emblemBasePath: '/images/covenants/blowhorn-seal',
    emblemAlt: 'Blowhorn official mark forged into a dark obsidian and antique gold royal seal',
  },
];

const highlights: ContributionHighlight[] = [];

export const covenantsData = {
  label: 'Sworn Banners & Open Source',
  heading: 'THE COVENANT OF THE FLAME',
  intro:
    'Sworn across three active engineering houses, recorded in the White Book through merged pull requests, peer code reviews, workflow automation, and frontend reliability.',
  factions,
  highlights,
};
