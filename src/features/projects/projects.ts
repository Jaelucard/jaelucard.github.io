import type { Project } from './types';

const github = 'https://github.com/Jaelucard/';

// The lap shortcut always opens the track, regardless of the featured project.
export const timingProject: Project = {
  id: 'f1-dashboard', round: '04', title: 'F1 Dashboard', category: 'Full stack',
  exampleLabel: 'Dashboard', instrument: 'Timing',
  summary: 'Turning my interest in Formula 1 into a real-time engineering challenge.',
  description: 'I wanted to understand how race engineers make sense of continuously changing information. I built a dashboard that processes live timing data and synchronises driver positions, race events and leaderboard updates. The challenge was deciding how to present multiple streams of information without overwhelming the person reading them.',
  media: { kind: 'image', src: '/assets/projects/f1-dashboard.webp', width: 1200, height: 669, alt: 'F1 Dashboard showing the leaderboard, race flags and track map at Monza' },
  role: 'Full-stack developer', stack: ['Python', 'FastAPI', 'React', 'WebSockets'], year: '2026',
  link: github + 'F1-Dashboard',
};

export const projects: Project[] = [
  {
    id:'elo', round:'01', title:'Elo', category:'Product engineering', fastest:true, exampleLabel:'Coffee chats', instrument:'Compare',
    summary:'Helping people understand where they are, where they want to go and how to get there.',
    description:`Elo is an AI-powered career planning platform built for people in Singapore. It helps users discover potential career paths, assess their existing skills against real job requirements and develop personalised roadmaps to close the gaps. Users can upload their CV, explore career opportunities and track their job applications in one place.

Working on Elo has taught me to approach software development from both a technical and product perspective. I work across interface design, feature development, backend integration and debugging, tracing issues from the user’s experience to their underlying cause. I’ve also been exploring how AI agents can help the team interpret customer feedback and prioritise improvements.`,
    role:'Product & software developer', stack:['Product thinking','Full-stack development','Debugging','User experience','AI integration'], year:'2026',link:'https://elocareers.com',linkLabel:'Visit Elo',
    media:{kind:'result',value:'Did my request go through?',context:'If you reload the page before Elo confirms a coffee chat request, you can retry it without starting over.'}
  },
  {
    id:'grimore', round:'02', title:'Grimore',category:'AI systems',exampleLabel:'Recall', instrument:'Language',
    summary:'Building a second brain that remembers why I changed my mind.',
    description:'I started Grimore because I was collecting more information than I could meaningfully retain. I designed a system that connects my observations, assumptions, experiments and reflections, allowing me to retrieve knowledge alongside the evidence behind it. Through this project, I’ve been exploring how AI can support long-term reasoning and personal knowledge management.',
    role:'Creator',stack:['Python','DeepSeek','Markdown','Obsidian'],year:'2026',link:'',
    media:{kind:'result',value:'Ask Grimore',context:'“What did I learn in Shenzhen that changed my mind?”'}
  },
  {
    id: 'xiaoming', round: '03', title: 'Xiaoming', category: 'AI agent',
    exampleLabel: 'Test run', instrument: 'Checks',
    summary: 'Teaching an AI agent when to act and when to ask.',
    description: 'I developed a Chinese-language task agent capable of interpreting conversational instructions and executing structured operations. Much of my work involved identifying where the model misunderstood intent, designing safeguards around its actions and building evaluation pipelines to reproduce failures. I iteratively refined its behaviour through automated testing and browser-based validation.',
    media: { kind: 'result', value: '117 / 117', context: 'Cases passed in one Chromium and DeepSeek run. I checked the screen, API and saved data at 310 points.' },
    role: 'AI agent developer', stack: ['TypeScript', 'React', 'Express', 'DeepSeek'], year: '2026',
    link: github + 'todo-agent',
    evidence: { label: 'Test notes (中文)', href: github + 'todo-agent/blob/main/SUBMIT.md' },
  },
  timingProject,
  {
    id: 'tetrish', round: '05', title: 'tetriSH', category: 'Systems',
    exampleLabel: 'Gameplay', instrument: 'Events',
    summary: 'Understanding what happens beneath the application layer.',
    description: 'Working in a team of three, I developed the terminal game client, handling rendering, keyboard input and gameplay logic in C. Getting multiplayer sessions working across different networks required me to investigate connectivity issues involving Docker, TLS and NAT. It gave me practical experience debugging systems across multiple layers of the software stack.',
    media: { kind: 'image', src: '/assets/projects/tetrish.webp', width: 1132, height: 739, alt: 'tetriSH terminal match showing two player boards, upcoming pieces and controls' },
    role: 'Game client · Team of three', stack: ['C', 'ncurses', 'OpenSSL', 'Docker'], year: '2026',
    link: github + 'tetrish',
  },

];
