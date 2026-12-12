export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & machine learning',
    skills: ['LLM evaluation', 'tool calling', 'structured extraction', 'scikit-learn', 'XGBoost', 'LightGBM'],
  },
  {
    title: 'Applications & data',
    skills: ['Python', 'FastAPI', 'TypeScript', 'React', 'Express', 'REST APIs', 'MongoDB', 'SQLite'],
  },
  {
    title: 'Systems & tools',
    skills: ['C', 'Java', 'Lucid HDL', 'Git', 'Docker', 'Excel VBA'],
  },
  {
    title: 'Languages',
    skills: ['English (native)', 'Chinese (proficient)', 'Korean (basic)'],
  },
];
