import { useState } from 'react';

const TICKER_ITEMS = [
  'Jarrod Low',
  'Based in Hangzhou',
  'Computer Science',
  'SUTD · ZJU',
] as const;

const GROUP_ITEMS = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

export function Ticker() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="ticker">
      <div className="ticker-track" aria-hidden="true" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
        <div className="ticker-group">
          {GROUP_ITEMS.map((item, index) => <span key={`a-${index}`}>{item}</span>)}
        </div>
        <div className="ticker-group">
          {GROUP_ITEMS.map((item, index) => <span key={`b-${index}`}>{item}</span>)}
        </div>
      </div>
      <button type="button" aria-label={paused ? 'Resume ticker' : 'Pause ticker'} onClick={() => setPaused(!paused)}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M6 3 21 12 6 21Z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} />
        </svg>
      </button>
    </div>
  );
}
