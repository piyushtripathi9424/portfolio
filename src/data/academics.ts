import type { AcademicTrack } from '../types/portfolio';

export const year1Data = {
  label: 'First Year · Academics',
  heading: 'YEAR 1 ACADEMIC LEDGER',
  intro:
    'B.Tech CSE (Data Science) at Rathinam Institute of Technology, Bangalore (2025 to Present): separate VTU and MirAI academic records on a 10-point scale.',
  tracks: [
    {
      id: 'vtu-year-1',
      eyebrow: 'University Record · VTU',
      badge: '2 Semesters',
      title: 'VTU · Year 1',
      subtitle: 'Rathinam Institute of Technology (2025 to Present)',
      scoreLabel: 'University CGPA',
      overallCgpa: '8.61',
      metrics: [
        { label: 'Semester 1 SGPA', value: '8.17 / 10' },
        { label: 'Semester 2 SGPA', value: '9.05 / 10' },
      ],
      note: 'Overall University CGPA (8.61/10) across Semester 1 (8.17) and Semester 2 (9.05).',
    },
    {
      id: 'mirai-year-1',
      eyebrow: 'Separate Track · MirAI',
      badge: 'Bangalore · Year 1',
      title: 'MirAI · Year 1',
      subtitle: 'Dedicated MirAI academic evaluation',
      scoreLabel: 'MirAI CGPA',
      overallCgpa: '9.01',
      metrics: [
        { label: 'Academic Period', value: '2025 to Present' },
        { label: 'Specialization', value: 'CSE (Data Science)' },
      ],
      note: 'Independent MirAI CGPA (9.01/10) maintained alongside VTU coursework.',
    },
  ] satisfies AcademicTrack[],
  leadership: {
    eyebrow: 'Leadership & Activities · Campus',
    badge: 'Rathinam Institute of Technology',
    title: 'Vice President · Sports Club',
    description:
      'Serve as Vice President of the college sports club, working with members and the club team to support campus athletics and activities.',
    sports: ['Cricket', 'Basketball', 'Badminton', 'Football', 'Table Tennis', '& More'],
  },
};
