export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: 'AI & machine learning', skills: ['LLM evaluation', 'Tool calling', 'DeepSeek', 'Nemotron', 'PyTorch', 'scikit-learn', 'LightGBM'] },
  { title: 'Languages', skills: ['Python', 'TypeScript', 'SQL', 'Rust', 'C', 'Java', 'Lucid HDL'] },
  { title: 'Applications & data', skills: ['FastAPI', 'React', 'Express', 'WebSockets', 'SQLite', 'MongoDB'] },
  { title: 'Systems & tools', skills: ['Linux', 'Docker', 'Git', 'ncurses', 'OpenSSL', 'Excel VBA'] },
  { title: 'Spoken', skills: ['English', 'Chinese', 'Korean'] },
];
