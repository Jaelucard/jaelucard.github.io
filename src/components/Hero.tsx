import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cars, carImage, currentCar, monzaStars, selectCar, type Car } from '../features/garage/cars';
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

function CarImage({ car }: { car: Car }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="car-unavailable">Illustration unavailable</span>;
  return (
    <>
      <img src={carImage(car, 900)}
        srcSet={[480, 900, 1320, 1800].map(width => `${carImage(car, width)} ${width}w`).join(', ')}
        sizes="(max-width: 680px) 96vw, (max-width: 980px) 80vw, 780px"
        alt="" width="900" height="300" fetchPriority="high" draggable="false"
        onError={() => setFailed(true)} />
      {car.id === 'sf26-monza' && <svg className="nose-stars" viewBox="0 0 2172 724">
        <path d={monzaStars} fill="white" />
      </svg>}
    </>
  );
}

function Garage({ trace, preview }: Pick<HeroProps, 'trace' | 'preview'>) {
  const [car, setCar] = useState<Car | null>(null);
  useLayoutEffect(() => { setCar(currentCar()); }, []);
  const index = car ? cars.indexOf(car) : 0;
  const wake = useRef<SVGSVGElement>(null);
  const air = useId();
  const lines = useMemo(() => trace ? imprint(trace) : streams, [trace]);
  return (
    <figure className="garage">
      <figcaption className="car-caption mono">
        {!preview && <button type="button" aria-label="Previous Ferrari" onClick={() => setCar(selectCar(index - 1))}>
          <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" /></svg>
        </button>}
        <span aria-live="polite" aria-atomic="true">
          {car && <><b>{car.year}</b> Ferrari {car.model}</>}
          <noscript>2004 Ferrari F2004</noscript>
        </span>
        {!preview && <button type="button" aria-label="Next Ferrari" onClick={() => setCar(selectCar(index + 1))}>
          <svg aria-hidden="true" viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" /></svg>
        </button>}
      </figcaption>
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
        {car && <CarImage key={car.id} car={car} />}
        <noscript><img src={carImage(cars[0], 900)} alt="" width="900" height="300" /></noscript>
      </div>
    </figure>
  );
}

export function Hero({ quoteIndex, preview = false, onReplay, trace }: HeroProps) {
  return (
    <header className="hero" id={preview ? undefined : 'top'}>
      <div className={preview ? 'poster' : 'poster reveal'}>
        <Garage trace={trace} preview={preview} />
        <div className="nameplate">
          <p className="eyebrow poster-eyebrow">AI Enthusiast <span>·</span> Forward Deployed Engineer</p>
          <h1 className="poster-title display">JARROD</h1>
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
          <p className="poster-desc">
            I like figuring out why things don’t work, talking to the people affected and building something that makes their lives a little easier.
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
    </header>
  );
}
