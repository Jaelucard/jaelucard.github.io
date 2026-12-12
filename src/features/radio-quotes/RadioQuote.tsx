import { useEffect, useState } from 'react';
import { radioQuotes } from './quotes';
import { dailyIndex, nextSingaporeMidnight } from './schedule';

export function RadioQuote() {
  // The static HTML and first browser render match, even across midnight.
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {

    let timer: ReturnType<typeof setTimeout>;

    function refresh() {
      clearTimeout(timer);
      const now = Date.now();
      setIndex(dailyIndex(now, radioQuotes.length));
      timer = setTimeout(refresh, nextSingaporeMidnight(now) - now);
    }

    function onVisibilityChange() {
      if (document.visibilityState === 'visible') refresh();
    }

    refresh();
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pageshow', refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);

  const quote = radioQuotes[index ?? 0];
  return (
    <div className="radio">
      <div className="quote">
        <span className="tag">Team radio</span>
        <span aria-live="polite"><strong>“{quote.text}”</strong> {quote.speaker}</span>
        <button type="button" onClick={() => setIndex((i) => ((i ?? 0) + 1) % radioQuotes.length)}>Next quote</button>
      </div>
    </div>
  );
}
