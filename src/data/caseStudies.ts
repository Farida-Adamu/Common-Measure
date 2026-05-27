export interface CaseStudy {
  number: string;
  yearLine: string;
  title: string;
  subtitle: string;
  tags: string[];
  thumbColor: string;
  thumbRotation: number;
  thumbStrokeWidth: number;
  thumbOpacity: number;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    number: '01',
    yearLine: '2025 — ongoing',
    title: 'A method, not yet a portfolio',
    subtitle: 'Internal — a note on starting out',
    tags: ['Research Design', 'Studio'],
    thumbColor: '#A8B544',
    thumbRotation: 38,
    thumbStrokeWidth: 6,
    thumbOpacity: 0.06,
  },
  {
    number: '02',
    yearLine: 'Open brief',
    title: 'Looking for our first collaborator',
    subtitle: 'Reserved — your project here',
    tags: ['Inquiry', 'Data Design'],
    thumbColor: '#C7D266',
    thumbRotation: -42,
    thumbStrokeWidth: 5,
    thumbOpacity: 0.05,
  },
  {
    number: '03',
    yearLine: 'In preparation',
    title: 'A field guide we’re writing as we go',
    subtitle: 'Studio publication — forthcoming',
    tags: ['Knowledge Systems', 'Editorial'],
    thumbColor: '#9CAA3F',
    thumbRotation: 20,
    thumbStrokeWidth: 7,
    thumbOpacity: 0.07,
  },
];
