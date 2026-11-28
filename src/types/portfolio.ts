export type SectionId =
  | 'home'
  | 'about'
  | 'year-1'
  | 'attributes'
  | 'projects'
  | 'covenants'
  | 'journey'
  | 'summon';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export interface CharacterField {
  label: string;
  value: string;
  note?: string;
}

export interface AcademicMetric {
  label: string;
  value: string;
}

export interface AcademicTrack {
  id: string;
  eyebrow: string;
  badge: string;
  title: string;
  subtitle: string;
  scoreLabel: string;
  overallCgpa: string;
  metrics: AcademicMetric[];
  note?: string;
}

export type AttributeId =
  | 'intelligence'
  | 'strength'
  | 'dexterity'
  | 'attunement'
  | 'endurance'
  | 'faith';

export interface AttributeItem {
  id: AttributeId;
  name: string;
  discipline: string;
  plainSummary: string;
  description: string;
  technologies: string[];
  citadelLink?: string;
  linkedProjectIds: string[];
  linksToCovenants?: boolean;
}

export type RelicMotif =
  | "watchman's lens"
  | 'sealed mirror'
  | "seeker's lantern"
  | 'forge anvil'
  | 'iron press';

export interface RelicProject {
  id: string;
  name: string;
  realmTag: string;
  motif: RelicMotif;
  badgeLabel?: string;
  isDummySlot?: boolean;
  description: string;
  highlights?: string[];
  technologies: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  imageBasePath: string;
  imageAlt: string;
  artifactNotes: string;
}

export interface CovenantFaction {
  id: 'meshery' | 'layer5' | 'blowhorn';
  name: string;
  bannerTag?: string;
  roleTitle: string;
  summary: string;
  githubUrl: string;
  websiteUrl?: string;
  emblemBasePath: string;
  emblemAlt: string;
}

export interface ContributionHighlight {
  title: string;
  url: string;
  repo: string;
}

export interface GitHubPullRequestItem {
  number: number;
  title: string;
  url: string;
  repo: string;
  mergedAt: string;
}

export interface GitHubSnapshot {
  username: string;
  asOf: string;
  mergedCount: number | null;
  reviewedCount: number | null;
  recentMergedPRs: GitHubPullRequestItem[];
}

export interface JourneyEncounter {
  id: string;
  realm: string;
  challenge: string;
  description: string;
  skills: string[];
  outcome: string | null;
  linkUrl: string | null;
  linkLabel: string | null;
}

export interface SiteConfig {
  ownerName: string;
  title: string;
  description: string;
  siteUrl: string | null;
  githubUsername: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  leetcodeUrl: string | null;
  codeforcesUrl: string | null;
  email: string;
  resumePdfPath: string | null;
  navItems: NavItem[];
  loaderText: string;
  hero: {
    headline: string;
    nameLine: string;
    roleLine: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollCue: string;
  };
  about: {
    label: string;
    heading: string;
    portraitImagePath: string | null;
    portraitAlt: string;
    epigraph?: string;
    paragraphs: string[];
    profileTitle: string;
    profileFields: CharacterField[];
  };
  contact: {
    label: string;
    heading: string;
    rookeryLabel?: string;
    body: string;
    primaryCta: string;
    footerLine: string;
    footerOath?: string;
  };
}
