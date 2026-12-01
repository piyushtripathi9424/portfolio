import type { ContributionHighlight, CovenantFaction } from '../types/portfolio';

const factions: CovenantFaction[] = [
  {
    id: 'meshery',
    name: 'Meshery',
    bannerTag: 'Maintainer · Cloud Native (CNCF)',
    roleTitle: 'CNCF Project · Maintainer',
    summary:
      'Triaging GitHub issues, reviewing pull requests, and shipping bug fixes, UI/UX improvements, metrics routing, and schema updates.',
    githubUrl: 'https://github.com/meshery/meshery',
    emblemBasePath: '/images/covenants/meshery-seal',
    emblemAlt: 'Meshery official mark framed inside a midnight sapphire and cyan geometric emblem',
  },
  {
    id: 'layer5',
    name: 'Layer5',
    bannerTag: 'Maintainer · Ecosystem & Docs',
    roleTitle: 'Ecosystem Maintainer · Code Review',
    summary:
      'Contributing across Layer5 repositories, reviewing pull requests, coordinating issues, and resolving layout, SVG theme, and accessibility bugs.',
    githubUrl: 'https://github.com/layer5io',
    emblemBasePath: '/images/covenants/layer5-seal',
    emblemAlt: 'Layer5 official emblem framed inside a midnight sapphire and lime-cyan badge',
  },
  {
    id: 'blowhorn',
    name: 'Blowhorn AI',
    bannerTag: 'Maintainer · Agentic AI',
    roleTitle: 'Open-Source Maintainer · Workflows',
    summary:
      'Leading open-source development, peer code reviews, repository structure, CI workflows, and reusable agentic skills inside Blowhorn AI.',
    githubUrl: 'https://github.com/blowhorn-ai',
    websiteUrl: 'https://blowhorn.ai',
    emblemBasePath: '/images/covenants/blowhorn-seal',
    emblemAlt: 'Blowhorn official mark framed inside a midnight sapphire and cyan badge',
  },
];

const highlights: ContributionHighlight[] = [];

export const covenantsData = {
  label: '05 · Open Source Maintainership',
  heading: 'UPSTREAM ENGINEERING & PRs',
  intro:
    'Open-source maintainer across Meshery (CNCF), Layer5, and Blowhorn AI, with 20 merged pull requests and 50+ pull request reviews helping contributor changes reach merge-ready quality.',
  factions,
  highlights,
};
