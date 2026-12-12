import { useId, useMemo, useRef } from 'react';
import { monogram } from './LogoButton';
import type { Frame } from '../features/lap/telemetry';
import { RadioQuote } from '../features/radio-quotes/RadioQuote';
import './poster.css';

type HeroProps = {
  quoteIndex?: number;
  preview?: boolean;
  onReplay?: (trigger: HTMLButtonElement) => void;
  trace?: Frame[];
};

// Coordinates use the car's 900 x 300 print area. The ink extends to the page edges.
const streams = Array.from({ length: 14 }, (_, i) => {
  const y = 134 + i * 8;
  return `M-1200 ${y} H-180 C120 ${y} 240 ${i * 15 + 43} 480 ${i * 13 + 36}
    S780 ${i * 14 + 76} 914 ${i * 9 + 132} S1190 ${i * 19 + 35} 2100 ${i * 22 + 12}`;
});

// The first and last stretches of a drive bend the inlet and the wake.
// Sample only the control points so the artwork stays the same size.
function imprint(frames: Frame[]) {
  const start = frames[Math.floor(frames.length * .12)];
  const end = frames[Math.floor(frames.length * .88)];
  const peak = Math.max(...frames.map(f => Math.abs(f.speed)));
  return streams.map((_, i) => {
    const y = 115 + i * 11;
    const fan = (i - 7) * peak / 10;
    return `M-1200 ${y} H-425 Q-185 ${y + start.steering * 70 + fan} 0 ${y - start.speed}
      C255 ${y - 66} 471 ${y - 94} 745 ${y} S1000 ${y - end.speed - fan} 1140 ${y + end.steering * 80 + fan}
      S1470 ${y} 2100 ${y}`;
  });
}

function Car({ trace }: Pick<HeroProps, 'trace'>) {
  const wake = useRef<SVGSVGElement>(null);
  const air = useId();
  const lines = useMemo(() => trace ? imprint(trace) : streams, [trace]);
  return (
    <div className="illustration" aria-hidden="true"
      onPointerMove={(event) => {
        if (!wake.current || event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        wake.current.style.transform = `skewY(${(0.5 - (event.clientY - bounds.top) / bounds.height) * 6}deg)`;
      }}
      onPointerLeave={() => { if (wake.current) wake.current.style.transform = ''; }}
    >
      <svg className="poster-streams" ref={wake} viewBox="0 0 900 300" fill="none" stroke="currentColor">
        <defs>
          <linearGradient id={air} x1="0" x2="1">
            <stop offset=".27" stopColor="currentColor" stopOpacity="0" />
            <stop offset=".36" stopColor="currentColor" stopOpacity=".54" />
            <stop offset=".63" stopColor="currentColor" stopOpacity=".74" />
            <stop offset=".77" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {lines.map((d, i) => <path key={i} d={d} stroke={`url(#${air})`} strokeWidth={i === 7 ? 2.5 : .72} />)}
        <g className="poster-wind" strokeWidth="2">
          {lines.filter((_, i) => i % 3 === 0).map((d, i) => (
            <path key={i} d={d} strokeDasharray={`${46 + 16 * i} ${250 + 57 * i}`} />
          ))}
        </g>
      </svg>
      <img src="/assets/23-2172.webp"
        srcSet="/assets/23-480.webp 480w, /assets/23-960.webp 960w, /assets/23-1296.webp 1296w, /assets/23-2172.webp 2172w"
        sizes="(max-width: 720px) 96vw, (max-width: 1400px) 64vw, 900px"
        alt="" width="2172" height="724" fetchPriority="high" draggable="false" />
      <svg className="car-mark" viewBox="0 0 676 526">
        <path d={monogram} fill="var(--paper)" fillRule="evenodd" />
      </svg>
    </div>
  );
}

export function Hero({ quoteIndex, preview = false, onReplay, trace }: HeroProps) {
  return (
    <header className="hero" id={preview ? undefined : 'top'}>
      <div className={preview ? 'poster' : 'poster reveal'}>
        <p className="eyebrow poster-eyebrow">AI Engineer <span>·</span> Systems Builder</p>
        <h1 className="poster-title display">JARROD</h1>
        <Car trace={trace} />
        <div className="poster-info">
          <div className="cells" role="group" aria-label="Quick stats and F1 radio quote">
            <div className="cell">
              <span className="cell-label">Seasons</span>
              <span className="cell-value">23</span>
            </div>
            <div className="cell">
              <span className="cell-label">Current Circuit</span>
              <span className="cell-value">Hangzhou</span>
            </div>
            <RadioQuote fixedIndex={quoteIndex} />
          </div>
          <div className="poster-foot">
            <p className="poster-desc">
              Computer Science and Design student at SUTD. I train vision models,
              stress‑test language models, and build the systems around them.
            </p>
            {!preview && <div className="poster-actions">
              <a className="hero-scroll" href="#projects">View projects <span aria-hidden="true">↓</span></a>
              <button className="hero-play" type="button" onClick={event => onReplay?.(event.currentTarget)}>
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 1 11 7 1 13Z" /></svg>
                {trace ? 'Your replay' : 'Lap replay'}
              </button>
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
}
