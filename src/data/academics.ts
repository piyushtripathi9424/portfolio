import type { AcademicTrack } from '../types/portfolio';

export const year1Data = {
  label: 'First Year · Academics',
  heading: 'YEAR 1 ACADEMIC LEDGER',
  intro:
    'Separate first-year performance records for VTU and MirAI in Computer Science and Engineering (Data Science).',
  tracks: [
    {
      id: 'vtu-year-1',
      eyebrow: 'University Record · VTU',
      badge: '2 Semesters',
      title: 'VTU · Year 1',
      subtitle: 'Semester-wise SGPA and Year 1 aggregate',
      scoreLabel: 'Overall CGPA',
      overallCgpa: '8.61',
      metrics: [
        { label: 'Semester 1 SGPA', value: '8.17' },
        { label: 'Semester 2 SGPA', value: '9.05' },
      ],
      note: 'Overall VTU CGPA (8.61) calculated across Semester 1 (8.17) and Semester 2 (9.05).',
    },
    {
      id: 'mirai-year-1',
      eyebrow: 'Separate Track · MirAI',
      badge: 'MirAI Record',
      title: 'MirAI · Year 1',
      subtitle: 'Dedicated MirAI first-year academic evaluation',
      scoreLabel: 'MirAI CGPA',
      overallCgpa: '9.01',
      metrics: [
        { label: 'Academic Year', value: 'Year 1' },
        { label: 'Specialization', value: 'CSE (Data Science)' },
      ],
      note: 'Maintained independently from VTU university CGPA.',
    },
  ] satisfies AcademicTrack[],
};
