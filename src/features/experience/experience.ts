export interface Experience {
  position: string;
  title: string;
  organization: string;
  note: string;
  time: string;
}

export const experience: Experience[] = [
  {
    position: 'P1', title: 'B.Eng. in Computer Science and Design',
    organization: 'SUTD, Singapore · Expected graduation May 2028',
    note: 'I’m at Zhejiang University in Hangzhou from September 2026 to August 2027 through SUTD’s Global Innovation Internships programme. I also spent a semester there on a TIIDE scholarship in 2025.',
    time: '2024–2028',
  },
  {
    position: 'P2', title: 'Founder & Creative Director', organization: 'Rascasse Productions',
    note: 'Motorsport storytelling, creative direction, animation, branding and production.',
    time: '2026–Present',
  },
  {
    position: 'P3', title: 'Computer Vision Intern', organization: 'MolarData, Hangzhou',
    note: 'I reviewed model-generated image labels, corrected annotations and added training examples. I also helped build a photo editor that lets photographers adjust focal length after taking a shot and extend the scene beyond the frame.',
    time: 'Oct–Dec 2025',
  },
  {
    position: 'P4', title: 'Database Management Assistant', organization: 'MINDEF, Singapore',
    note: 'I maintained service injury claims records for the Singapore Armed Forces. I combined recurring review and payment steps into an Excel VBA macro to reduce manual entry.',
    time: 'Mar 2022–Feb 2024',
  },
];
