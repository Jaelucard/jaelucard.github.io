import { memo, useEffect, useRef, useState } from 'react';
import type { Project } from '../projects/types';
import { instruments } from './Instruments';
import { clock, landmark, nextTurnIndex, speedKmh } from './signals';
import { parseLap, type Frame, type Recordings } from './telemetry';
import './replay.css';

type Props = {
  project: Project;
  recording: Recordings | null;
  startPlaying: boolean;
};

const SpeedTrace = memo(function SpeedTrace({ frames }: { frames: Frame[] }) {
  const end = frames.length - 1;
  const ceiling = Math.max(10, ...frames.map(speedKmh));
  const points = frames.map((f, i) => `${i * 620 / end},${(48 - 44 * speedKmh(f) / ceiling).toFixed(1)}`).join(' ');
  return <svg viewBox="0 0 620 50" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 12H620M0 25H620M0 38H620" stroke="currentColor" opacity=".13" />
    <polygon points={`0,50 ${points} 620,50`} fill="var(--rosso)" opacity=".16" />
    <polyline points={points} fill="none" stroke="var(--rosso-light)" strokeWidth="1.7" vectorEffect="non-scaling-stroke" />
  </svg>;
});

function RacePrint({ frames, own }: { frames: Frame[]; own: boolean }) {
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    let objectUrl = '';
    import('./print').then(({ makePrint }) => makePrint(frames, own)).then(blob => {
      if (active) {
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      }
    }).catch(() => { if (active) setFailed(true); });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [frames, own]);

  return <div className="race-print">
    {url ? <>
      <img width="1500" height="2000" src={url} alt={`Marina Bay race print, ${own ? 'your recording' : 'simulated lap'}, ${clock(frames.at(-1)!.t)}, peak ${Math.max(...frames.map(speedKmh))} km/h`} />
      <a href={url} download={`marina-bay-${own ? 'your-run' : 'simulation'}.png`}>Save PNG ↓</a>
      <p>Speed and steering shape the red lines. The map traces the recorded path.</p>
    </> : <p role="status">{failed ? 'Couldn’t make this print. Check your connection and try again.' : 'Drawing your print…'}</p>}
  </div>;
}

function Player({ frames, project, startPlaying, own }: Pick<Props, 'project' | 'startPlaying'> & { frames: Frame[]; own: boolean }) {
  const end = frames.length - 1;
  const [index, setIndex] = useState(startPlaying ? 0 : Math.round(end * .27));
  const [playing, setPlaying] = useState(startPlaying);
  const [rate, setRate] = useState(1);
  const [printing, setPrinting] = useState(false);
  useEffect(() => setPrinting(false), [project.id]);
  const { View, title, note } = instruments[project.instrument];
  const frame = frames[index];
  const playhead = useRef(index);

  useEffect(() => {
    if (!playing || printing) return;
    const first = performance.now();
    const startTime = frames[playhead.current].t;
    let raf = 0;
    function tick(now: number) {
      const t = startTime + (now - first) / 1000 * rate;
      let next = playhead.current;
      while (next < end && frames[next + 1].t <= t) next++;
      if (next !== playhead.current) {
        playhead.current = next;
        setIndex(next);
      }
      if (next === end) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    }
    function pauseWhenHidden() {
      if (document.hidden) setPlaying(false);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, [playing, rate, frames, end, printing]);

  function seek(next: number) {
    setPlaying(false);
    playhead.current = next;
    setIndex(next);
  }

  function toggle() {
    if (index === end) seek(0);
    setPlaying(!playing);
  }

  return <>
    <div className="instrument-heading">
      <h3 className="instrument-title">{printing ? 'Race print' : title}</h3>
      <button type="button" aria-expanded={printing} onClick={() => {
        setPlaying(false);
        setPrinting(!printing);
      }}>{printing ? '← Replay' : 'Race print ↗'}</button>
    </div>
    {printing ? <RacePrint frames={frames} own={own} /> : <>
    <div className="instrument-stage">
      <View frames={frames} index={index} seek={seek} />
    </div>
    <div className="trace">
      <SpeedTrace frames={frames} />
      <span style={{ left: `${index / end * 100}%` }} />
      <input type="range" aria-label="Replay position" min={0} max={end} step={1} value={index}
        aria-valuetext={`${clock(frame.t)}, ${speedKmh(frame)} km/h, next ${landmark(frame)}`}
        onChange={event => seek(event.currentTarget.valueAsNumber)} />
    </div>
    <div className="transport">
      <button className="lap-play" type="button" aria-label={playing ? 'Pause replay' : 'Play replay'} onClick={toggle}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3 21 12 6 21Z'} />
        </svg>
      </button>
      <span className="lap-clock">{clock(frame.t)} <small>/ {clock(frames[end].t)}</small></span>
      <button type="button" className="lap-rate" aria-label={`Playback speed ${rate}×, change speed`}
        onClick={() => setRate(rate === 4 ? 1 : rate * 2)}>{rate}×</button>
      {([-1, 1] as const).map(direction => (
        <button type="button" key={direction} disabled={direction < 0 ? index === 0 : index === end}
          aria-label={direction < 0 ? 'Previous corner or start' : 'Next corner or end'}
          title={direction < 0 ? 'Previous corner or start' : 'Next corner or end'}
          onClick={() => seek(nextTurnIndex(frames, index, direction))}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path transform={direction < 0 ? 'rotate(180 9 9)' : undefined} d="M2 2 12 9 2 16ZM13 2h2v14h-2Z" />
          </svg>
        </button>
      ))}
    </div>
    <p className="lap-note">{note}</p>
    </>}
  </>;
}

export default function LapReplay({ project, recording, startPlaying }: Props) {
  const [reference, setReference] = useState<Frame[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [source, setSource] = useState(recording?.lap ? 'lap' : recording?.partial ? 'partial' : 'reference');
  const own = source !== 'reference';
  const frames = own ? (source === 'lap' ? recording?.lap : recording?.partial) : reference;

  useEffect(() => {
    if (own || reference) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let active = true;
    setFailed(false);
    async function load() {
      try {
        const response = await fetch('/reference-lap.json', { signal: controller.signal });
        if (!response.ok) throw new Error('Replay unavailable');
        const data = parseLap(await response.json());
        if (active) setReference(data);
      } catch {
        if (active) setFailed(true);
      } finally {
        clearTimeout(timer);
      }
    }
    void load();
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
    };
  }, [attempt, own, reference]);

  return <section className="lap-replay" aria-label="Interactive project study">
    <div className="lap-top mono">
      <span>Lap replay</span>
      {recording
        ? <select aria-label="Recording" value={source} onChange={event => setSource(event.currentTarget.value)}>
            {recording.lap && <option value="lap">Last valid lap</option>}
            {recording.partial && <option value="partial">Your run</option>}
            <option value="reference">Simulated lap</option>
          </select>
        : <span>Marina Bay · Simulation</span>}
    </div>
    {frames ? <Player key={source} frames={frames} own={own} project={project} startPlaying={startPlaying} />
      : failed ? <p role="alert">The simulated lap didn’t load. <button className="lap-retry" type="button" onClick={() => setAttempt(n => n + 1)}>Try again</button></p>
        : <p role="status">Loading lap…</p>}
  </section>;
}
