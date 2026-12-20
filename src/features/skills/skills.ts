export interface SkillGroup {
  title: string;
  skills: string[];
}

// Skills demonstrated by the project beyond its listed technology stack.
export const projectSkills: Record<string, string[]> = {
  elo: ['Mobile UX', 'Accessibility', 'Error recovery'],
  grimore: ['Information retrieval', 'AI integration'],
  xiaoming: ['Tool calling', 'LLM evaluation', 'Regression testing', 'AI integration'],
  'f1-dashboard': ['Data visualisation', 'Full-stack development'],
  tetrish: ['Networking', 'Debugging'],
};

export const skillGroups: SkillGroup[] = [
  { title: 'Product engineering', skills: ['Full-stack development', 'Mobile UX', 'Accessibility', 'Error recovery', 'Data visualisation'] },
  { title: 'AI & machine learning', skills: ['AI integration', 'Tool calling', 'Information retrieval', 'LLM evaluation', 'DeepSeek', 'PyTorch', 'scikit-learn', 'LightGBM'] },
  { title: 'Languages & frameworks', skills: ['Python', 'TypeScript', 'C', 'SQL', 'React', 'FastAPI', 'Express'] },
  { title: 'Systems & reliability', skills: ['Regression testing', 'Debugging', 'Networking', 'WebSockets', 'Docker', 'Linux', 'Git'] },
  { title: 'Spoken', skills: ['English', 'Chinese', 'Korean'] },
];
