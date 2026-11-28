import type { JourneyEncounter } from '../types/portfolio';

export const journeyData = {
  label: 'Kingsroad & Experience',
  heading: 'THE ROAD OF TRIALS',
  intro:
    'Chronicles along the Kingsroad: verified open-source alliances alongside reserved banner slots for upcoming chapters.',
  encounters: [
    {
      id: 'encounter-covenant',
      realm: 'Kiln & Crown · Allied Banners',
      challenge: 'Meshery, Layer5 & Blowhorn: Ecosystem Contributions',
      description:
        'Sworn contributor across Meshery, Layer5, and Blowhorn repositories, shipping responsive UI and schema fixes, establishing repository templates and automation workflows, and reviewing pull requests.',
      skills: ['Frontend & Schema Fixes', 'Repository Automation', 'Pull Request Reviews', 'Git & CI'],
      outcome:
        'Verified merged pull requests and peer code reviews entered into the White Book across Meshery, Layer5, and Blowhorn.',
      linkUrl: 'https://github.com/meshery',
      linkLabel: 'Inspect Allied Repositories',
    },
    {
      id: 'encounter-dummy-1',
      realm: 'Kingsroad Reserve I',
      challenge: 'Upcoming Chronicle: Featured Build',
      description:
        'Reserved banner entry prepared for an upcoming flagship engineering build and documented architectural outcome.',
      skills: [],
      outcome: null,
      linkUrl: null,
      linkLabel: null,
    },
    {
      id: 'encounter-dummy-2',
      realm: 'Kingsroad Reserve II',
      challenge: 'Open Horizon: Future Milestone',
      description:
        'Additional chronicle slot reserved along the Kingsroad to record future technical challenges, applied engineering skills, and outcomes.',
      skills: [],
      outcome: null,
      linkUrl: null,
      linkLabel: null,
    },
  ] satisfies JourneyEncounter[],
};
