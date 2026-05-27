export interface Service {
  name: string;
  desc: string;
  subs: string[];
}

export const SERVICES: Service[] = [
  {
    name: 'Research Design',
    desc: 'We translate consequential questions into rigorous, fundable research programs. Mixed-method study design, sampling strategy, and instrument development built to withstand scrutiny — and to surface findings that move decisions.',
    subs: [
      'Study design & methodology',
      'Survey instrument design',
      'Qualitative protocols',
      'Sampling & ethics review',
    ],
  },
  {
    name: 'Inquiry',
    desc: 'Fieldwork and analysis carried out by senior researchers. We work directly with communities, archives, and institutional partners — collecting evidence that is precise, contextual, and accountable to the people it concerns.',
    subs: [
      'Fieldwork & interviews',
      'Quantitative analysis',
      'Document & policy review',
      'Synthesis & sense-making',
    ],
  },
  {
    name: 'Data Design',
    desc: 'We turn data into legible, defensible artifacts: dashboards, indices, visual essays, and printed reports. Every chart we publish is editorially edited — built to clarify, not to perform.',
    subs: [
      'Indicators & indices',
      'Editorial visualisation',
      'Dashboards & tools',
      'Print & report design',
    ],
  },
  {
    name: 'Knowledge Systems',
    desc: 'Long-term infrastructure for organisations that produce knowledge as their core output. Taxonomies, internal databases, and publishing pipelines — designed so that what you learn today is still useful in ten years.',
    subs: [
      'Taxonomy & data models',
      'Internal databases',
      'Publishing pipelines',
      'Documentation & training',
    ],
  },
];
