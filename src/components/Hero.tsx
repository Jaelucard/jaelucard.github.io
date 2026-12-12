import { Icon } from './Icon';
import { Racing } from './Racing';
import { Resume } from './Resume';

export function Hero({ play, preview = false }: { play?: () => void; preview?: boolean }) {
  return (
    <header className="hero" id={preview ? undefined : 'top'}>
      <Racing />
      <div className="intro">
        <p className="special">
          <i aria-hidden="true" />
          AI applications <span>/</span> Backend engineering
        </p>
        <h1 className="display">Jarrod Low</h1>
        <p className="statement">
          I built Elo’s résumé parser and learning planner. My other projects include a toolkit for testing
          language models and a task assistant that works in Chinese.
        </p>
        <dl className="facts">
          {[
            ['Based in', 'Hangzhou'],
            ['Internship start', 'Feb or Mar 2027'],
            ['Duration', '4 to 6 months'],
          ].map(([a, b]) => (
            <div key={a}>
              <dt>{a}</dt>
              <dd>{b}</dd>
            </div>
          ))}
        </dl>
        {!preview && (
          <div className="actions">
            <a href="#projects" className="pill solid">
              View projects
            </a>
            <Resume />
            <button className="play" onClick={play}>
              <Icon kind="play" />
              Play intro
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
