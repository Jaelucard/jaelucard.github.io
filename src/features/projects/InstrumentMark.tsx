import { TRACK } from '../marina-bay/track';
import type { Project } from './types';

const line = TRACK.points.map(p => `${(p.x / TRACK.width * 47 + 9).toFixed(1)},${(p.y / TRACK.height * 31 + 5).toFixed(1)}`).join(' ');

export function InstrumentMark({ name }: { name: Project['instrument'] }) {
  return <svg className="instrument-mark" width="65" height="40" viewBox="0 0 65 40" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
    {name === 'Timing' && <polyline points={line} />}
    {name === 'Language' && [4, 9, 22, 13, 30, 19, 9, 15, 5].map((h, i) =>
      <path key={i} d={`M${12 + i * 5} ${20 - h / 2}v${h}`} />)}
    {name === 'Checks' && <>
      <path d="M12 9l3 3 6-6m-9 14 3 3 6-6M12 31l3 3 6-6" />
      <path d="M27 10h26M27 21h18M27 32h23" />
    </>}
    {name === 'Events' && <path d="M15 9l12 11-12 11M31 31h18" strokeWidth="3.5" />}
    {name === 'Light' && Array.from({ length: 9 }, (_, i) =>
      <rect key={i} x={18 + i % 3 * 11} y={6 + Math.floor(i / 3) * 11} width="7" height="7" stroke="none" fill="currentColor" opacity={i === 4 ? 1 : i % 2 ? .65 : .35} />)}
  </svg>;
}
