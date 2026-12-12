import { useMemo, useState } from 'react';
import { TRACK, TRACK_VIEW, sampleTrack } from '../marina-bay/track';
import type { Project } from '../projects/types';
import type { Frame } from './telemetry';
import { clock, features, inspectCall, landmark, pad, pedal, radio, speedKmh, type Fault } from './signals';

type ViewProps = {
  frames: Frame[];
  index: number;
  seek: (index: number) => void;
};

const track = TRACK.points.map(p => `${p.x},${p.y}`).join(' ');
const bounds = [TRACK_VIEW.x, TRACK_VIEW.y, TRACK_VIEW.width, TRACK_VIEW.height].join(' ');
const waypoints = TRACK.turns.map(turn => sampleTrack(TRACK.length * turn.progress));

function Timing({ frames, index }: ViewProps) {
  const frame = frames[index];
  const trail = frames.slice(Math.max(index - 45, 0), index + 1);
  const marker = waypoints[Number(landmark(frame).slice(1)) - 1] ?? TRACK.points[0];
  return <div className="timing-view">
    <svg viewBox={bounds} className="lap-map" aria-hidden="true">
      <polyline points={track} fill="none" stroke="#5d5858" strokeWidth="27" strokeLinejoin="round" />
      <polyline points={track} fill="none" stroke="#aaa49e" strokeWidth="4" strokeLinejoin="round" />
      <circle cx={marker.x} cy={marker.y} r="32" stroke="white" strokeWidth="6" strokeDasharray="12 10" fill="none" />
      <polyline points={trail.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="var(--rosso)" strokeWidth="27" strokeLinejoin="round" />
      <circle cx={frame.x} cy={frame.y} r="72" fill="var(--rosso)" opacity=".2" />
      <circle cx={frame.x} cy={frame.y} r="36" stroke="white" strokeWidth="9" fill="var(--rosso)" />
    </svg>
    <div className="timing-readout">
      <strong className="display">{speedKmh(frame)}</strong>
      <span className="mono">km/h{frame.speed < 0 && ' · R'}</span>
      <p className="mono">Next <b>{landmark(frame)}</b></p>
      <p className="mono">{frame.offTrack ? 'Off track' : pedal(frame)}</p>
    </div>
  </div>;
}

function Options<T extends string>({ items, active, select, label }: {
  items: T[]; active: T; select: (item: T) => void; label: string;
}) {
  return <div className="lap-options" role="group" aria-label={label}>
    {items.map(item => <button type="button" key={item} aria-pressed={item === active}
      onClick={() => select(item)}>{item}</button>)}
  </div>;
}

function Language({ frames, index, seek }: ViewProps) {
  const [style, setStyle] = useState<'Short' | 'Full' | 'Write'>('Short');
  const [custom, setCustom] = useState('');
  const text = style === 'Write' ? custom : radio(frames[index], style === 'Short' ? 'brief' : 'full');
  const stats = features(text);
  return <div className="language-view">
    <Options label="Radio style" items={['Short', 'Full', 'Write']} active={style}
      select={item => {
        if (item === 'Write') {
          seek(index);
          if (!custom) setCustom(text);
        }
        setStyle(item);
      }} />
    {style === 'Write'
      ? <textarea value={custom} aria-label="Write a radio call" maxLength={128} onChange={event => setCustom(event.target.value)} />
      : <p className="sample-call">“{text}”</p>}
    <dl className="language-counts">
      <div><dt>Words</dt><dd>{stats.words}</dd></div>
      <div><dt>Avg. length</dt><dd>{stats.average}</dd></div>
      <div><dt>Digits</dt><dd>{stats.digits}</dd></div>
      <div><dt>Punctuation</dt><dd>{stats.punctuation}</dd></div>
    </dl>
  </div>;
}

function Checks({ frames, index, seek }: ViewProps) {
  const [fault, setFault] = useState<Fault>('Wrong unit');
  const suite = useMemo(() => frames.map((_, i) => inspectCall(frames, i, fault)), [frames, fault]);
  const failures = useMemo(() => suite.flatMap((row, i) => row.passed ? [] : [i]), [suite]);
  const { checks } = suite[index];
  return <div className="checks-view">
    <Options label="Test fixture" items={['Clean', 'Wrong unit', 'Stale call']} active={fault} select={setFault} />
    <table>
      <thead><tr><th>Test</th><th>Expected</th><th>Received</th><th>Result</th></tr></thead>
      <tbody>{checks.map(({ field, got, want }) => <tr key={field}>
        <th scope="row">{field}</th><td>{want}</td><td>{got}</td>
        <td className={want !== got ? 'check-fail' : ''}>{want === got ? 'Pass' : 'Fail'}</td>
      </tr>)}</tbody>
    </table>
    <div className="check-report">
      <span className="mono">{failures.length} / {frames.length} calls failed</span>
      {failures.length > 0 && <button type="button" onClick={() => seek(failures.find(i => i > index) ?? failures[0])}>Next failure →</button>}
    </div>
  </div>;
}

function Events({ frames, index, seek }: ViewProps) {
  const start = Math.max(0, index - 3);
  return <div className="events-view">
    <div className="event-log mono">
      <div><span>Time</span><span>Pedal</span><span>Steer</span><span>km/h</span></div>
      {frames.slice(start, index + 1).map((f, i) => (
        <div key={f.t} data-current={i === index - start}>
          <span>{clock(f.t)}</span><span>{pedal(f)}</span>
          <span>{Math.round(f.steering * 100)}%</span><span>{speedKmh(f)}</span>
        </div>
      ))}
    </div>
    <div className="event-controls">
      <button type="button" disabled={!index} onClick={() => seek(index - 1)}>← Frame</button>
      <span className="mono">#{String(index).padStart(4, '0')}</span>
      <button type="button" disabled={index === frames.length - 1} onClick={() => seek(index + 1)}>Frame →</button>
    </div>
  </div>;
}

// Map position to a nine-panel light wall. The mask quantises the ink into
// individual LEDs without having to animate a DOM node per diode.
function Light({ frames, index }: ViewProps) {
  const [exposure, setExposure] = useState<'Trail' | 'Long'>('Trail');
  const path = useMemo(() => frames.map(f => `${(10 + f.x / TRACK.width * 280).toFixed(1)},${(10 + f.y / TRACK.height * 280).toFixed(1)}`), [frames]);
  const [x, y] = path[index].split(',');
  const brightness = 12 + speedKmh(frames[index]) / 11;
  return <div className="light-view">
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <pattern id="lap-led" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="3.8" fill="white" />
        </pattern>
        <mask id="lap-grid"><rect width="300" height="300" fill="url(#lap-led)" /></mask>
      </defs>
      <g mask="url(#lap-grid)">
        <rect width="300" height="300" fill="#443a3a" />
        <polyline fill="none" stroke="#cf1730" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round"
          points={path.slice(exposure === 'Long' ? 0 : Math.max(index - 70, 0), index + 1).join(' ')} />
        <circle cx={x} cy={y} r={brightness} fill="#ff5561" />
        <circle cx={x} cy={y} r={brightness * .55} fill="white" />
      </g>
      <path d="M100 0v300M200 0v300M0 100h300M0 200h300" fill="none" stroke="var(--carbon)" strokeWidth="7" />
    </svg>
    <div>
      <p className="mono">Exposure</p>
      <Options label="Light exposure" items={['Trail', 'Long']} active={exposure} select={setExposure} />
      <p className="mono">Panel {pad(1 + Math.min(2, Math.floor(Number(x) / 100)) + 3 * Math.min(2, Math.floor(Number(y) / 100)))}</p>
    </div>
  </div>;
}

export const instruments = {
  Timing: { View: Timing, title: 'Track position', note: 'The red dot follows the car. The dashed ring marks the next corner or the finish line.' },
  Language: { View: Language, title: 'Radio fingerprints', note: 'Compare the style of two calls or write your own. These counts describe the writing. They can’t prove authorship.' },
  Checks: { View: Checks, title: 'Radio regression', note: 'Each frame gets a scripted radio call. Try a unit error or a one-second delay and see which calls fail.' },
  Events: { View: Events, title: 'Terminal replay', note: 'Step through the recorded controls. Negative steering means left, positive means right. Inputs are sampled ten times a second.' },
  Light: { View: Light, title: 'Nine-panel light study', note: 'The car takes the place of a moving silhouette. Speed widens the glow. Long exposure keeps the entire path.' },
} satisfies Record<Project['instrument'], { View: (props: ViewProps) => React.ReactNode; title: string; note: string }>;
