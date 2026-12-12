import { Component, lazy, Suspense, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { Recordings } from '../features/lap/telemetry';
import { projects } from '../features/projects/projects';
import type { Project } from '../features/projects/types';
import './details.css';

const LapReplay = lazy(() => import('../features/lap/LapReplay'));

class ReplayBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p className="lap-fallback" role="alert">The lap viewer could not open. Reload to try again.</p>
      : this.props.children;
  }
}

type Props = {
  project: Project;
  trigger: HTMLButtonElement | null;
  onDismiss: () => void;
  onSelect: (project: Project) => void;
  recording: Recordings | null;
  startPlaying: boolean;
};

export function DetailPanel({ project, trigger, onDismiss, onSelect, recording, startPlaying }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [closing, setClosing] = useState(false);

  function requestClose() {
    if (closing) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onDismiss();
    setClosing(true);
    timer.current = setTimeout(onDismiss, 190);
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      clearTimeout(timer.current);
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [trigger]);

  return (
    <dialog
      ref={dialogRef}
      className={`detail-panel${closing ? ' closing' : ''}${project.fastest ? ' fastest' : ''}`}
      aria-modal="true"
      aria-labelledby="detail-title"
      onCancel={event => { event.preventDefault(); requestClose(); }}
      onClick={event => { if (event.target === event.currentTarget) requestClose(); }}
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button:enabled, a[href], input:enabled, textarea:enabled, select:enabled');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="detail-inner">
        <div className="detail-header">
          <div className="round-switch" role="group" aria-label="Explore the same lap through another project">
            {projects.map(item => <button
              key={item.id}
              type="button"
              aria-label={`${item.round} ${item.instrument}, ${item.title}`}
              title={item.title}
              aria-pressed={item.id === project.id}
              onClick={() => {
                onSelect(item);
                if (dialogRef.current) dialogRef.current.scrollTop = 0;
              }}
            >{item.round} <span>{item.instrument}</span></button>)}
          </div>
          <button ref={closeRef} className="detail-close" type="button" onClick={requestClose} aria-label="Close details">
            <span>Close</span> <b aria-hidden="true">×</b>
          </button>
        </div>
        <div className="detail-body">
          <div className="detail-intro">
            <span className="mono">Project / Round {project.round}{project.fastest && ' · Fastest lap'}</span>
            <h2 id="detail-title" className="detail-title display" aria-live="polite">{project.title}</h2>
            <p className="detail-description">{project.description}</p>
          </div>
          <div className="detail-record">
            {project.media.kind === 'image'
              ? <img className="detail-media" src={project.media.src} width={project.media.width}
                  height={project.media.height} alt={project.media.alt} />
              : <p className="detail-subtitle mono">{project.media.subtitle}</p>}
            <dl className="detail-facts">
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Stack</dt><dd>{project.stack}</dd></div>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
            </dl>
            <a className="detail-link" href={project.link} target="_blank" rel="noopener noreferrer">
              {project.linkLabel}
            </a>
          </div>
          <div className="detail-demo">
            <ReplayBoundary>
              <Suspense fallback={<p className="lap-fallback" role="status">Opening replay…</p>}>
                <LapReplay project={project} recording={recording} startPlaying={startPlaying} />
              </Suspense>
            </ReplayBoundary>
            <div className="detail-caption">
              <span>Switch rounds to see the same moment through a different project.</span>
              <a href="#marina-bay" onClick={onDismiss}>Drive your own ↘</a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
