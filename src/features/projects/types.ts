export type ProjectMedia =
  | { kind: 'image'; src: string; width: number; height: number; alt: string }
  | { kind: 'result'; value: string; context: string };

export interface Project {
  id: string;
  round: string;
  title: string;
  category: string;
  instrument: 'Compare' | 'Language' | 'Checks' | 'Events' | 'Timing';
  media: ProjectMedia;
  summary: string;
  description: string;
  role: string;
  stack: string[];
  year: string;
  link: string;
  linkLabel?: string;
  exampleLabel: string;
  evidence?: { label: string; href: string };
  fastest?: boolean;
}
