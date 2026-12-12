export type ProjectGroup = 'ai' | 'systems';

export type ProjectMedia =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'tokens' | 'regression' | 'conversation' | 'ticket' };

export interface Project {
  id: string;
  round: string;
  name: string;
  group: ProjectGroup;
  category: string;
  course?: string;
  fastest?: boolean;
  result: string;
  role: string;
  date?: string;
  stack?: string;
  title: string;
  description: string;
  links: [label: string, url: string][];
  media: ProjectMedia;
  note: string;
}
