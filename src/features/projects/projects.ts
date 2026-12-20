import type { Project } from './types';

const github = 'https://github.com/Jaelucard/';

// The lap shortcut always opens the track, regardless of the featured project.
export const timingProject: Project = {
  id: 'f1-dashboard', round: '05', title: 'F1 Dashboard', category: 'Full stack',
  instrument: 'Timing',
  summary: 'Follow a race live or replay a recorded session.',
  description: 'I built a timing screen that keeps the leaderboard, gaps and track map in sync. A FastAPI server streams OpenF1 data to React over WebSockets. Recorded sessions let me test the dashboard between races.',
  media: { kind: 'image', src: '/assets/projects/f1-dashboard.webp', width: 1200, height: 669, alt: 'F1 Dashboard showing the leaderboard, race flags and track map at Monza' },
  role: 'Full-stack developer', stack: ['Python', 'FastAPI', 'React', 'WebSockets'], year: '2026',
  link: github + 'F1-Dashboard',
};

export const projects: Project[] = [
  {
    id: 'patchproof', round: '01', title: 'PatchProof', category: 'AI tools', fastest: true,
    instrument: 'Compare',
    summary: 'Catch new errors even when a prompt’s overall score improves.',
    description: 'I built PatchProof to compare two prompts field by field. In a test with synthetic support tickets, a revised prompt mistook a question about a kettle for an order update. PatchProof rejected the change even though the total score rose.',
    media: { kind: 'result', value: '151 → 152', context: 'Checks passed out of 180. One previously correct field failed.' },
    role: 'Creator', stack: ['Python', 'TypeScript', 'React', 'Nemotron'], year: '2026',
    link: github + 'PatchProof',
    evidence: { label: 'Read the results', href: github + 'PatchProof/blob/main/docs/LIVE-RESULTS.md' },
  },
  {
    id: 'xiaoming', round: '02', title: 'Xiaoming', category: 'AI agent',
    instrument: 'Language',
    summary: 'Manage tasks in Chinese. Xiaoming asks which task you mean before deleting it.',
    description: 'I added a Chinese-language task agent to an existing chat app. When two tasks match a request, Xiaoming asks which one you mean. Before making a change, the server checks the task ID, its current state and the fields the user asked to edit.',
    media: { kind: 'result', value: '117 / 117', context: 'Cases passed in one Chromium and DeepSeek run. I checked the screen, API and saved data at 310 points.' },
    role: 'Coding assessment', stack: ['TypeScript', 'React', 'Express', 'DeepSeek'], year: '2026',
    link: github + 'todo-agent',
    evidence: { label: 'Test notes (中文)', href: github + 'todo-agent/blob/main/SUBMIT.md' },
  },
  {
    id: 'shopping-sessions', round: '03', title: 'Shopping Sessions', category: 'Data engineering',
    instrument: 'Checks',
    summary: 'Trace purchases back to the ads shoppers clicked in the previous seven days.',
    description: 'I built a Rust pipeline that removes duplicate events, groups activity into shopping sessions and writes daily reports to Parquet. It credits the last click before a purchase and counts each assisting campaign once, even if the shopper clicked its ads repeatedly.',
    media: { kind: 'result', value: '0.80–0.85 s', context: 'Median times on two local datasets with 20 million events and 5 million clicks each. Apple M2 Pro, warm input cache.' },
    role: 'Developer', stack: ['Rust', 'Rayon', 'Parquet', 'Docker'], year: '2026',
    link: github + 'databricks-shopping-sessions',
    evidence: { label: 'View benchmarks', href: github + 'databricks-shopping-sessions/blob/master/BENCHMARKS.md' },
  },
  {
    id: 'tetrish', round: '04', title: 'tetriSH', category: 'Systems',
    instrument: 'Events',
    summary: 'Play a multiplayer falling-block game in a terminal and replay the match.',
    description: 'Our team of three built a multiplayer terminal game in C for SUTD’s CoreStack project. I worked on the game loop, keyboard input and terminal rendering. To get players on different networks connected, I traced problems through Docker, TLS and NAT.',
    media: { kind: 'image', src: '/assets/projects/tetrish.webp', width: 1132, height: 739, alt: 'tetriSH terminal match showing two player boards, upcoming pieces and controls' },
    role: 'Game client · Team of three', stack: ['C', 'ncurses', 'OpenSSL', 'Docker'], year: '2026',
    link: github + 'tetrish',
  },
  timingProject,
];
