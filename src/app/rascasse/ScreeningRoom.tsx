'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { cuts, films, media, showreel, type Film } from './films';
import styles from './studio.module.css';

type OpenFilm = (event: MouseEvent<HTMLAnchorElement>, film: Film) => void;

function Play({ pause = false }: { pause?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={pause ? 'M6 4h4v16H6zm8 0h4v16h-4z' : 'M6 3.75a.8.8 0 0 1 1.2-.7l14 8.25a.8.8 0 0 1 0 1.4l-14 8.25a.8.8 0 0 1-1.2-.7z'} />
    </svg>
  );
}

function Reel({ open, suspended }: { open: OpenFilm; suspended: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);
  const active = cuts.reduce((current, cut, i) => cut.start <= time ? i : current, 0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const { connection } = navigator as Navigator & { connection?: { saveData: boolean } };
    const sync = () => setEnabled(!reduced.matches && !connection?.saveData);
    sync();
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const element = video.current!;
    if (!enabled || suspended) {
      element.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
      else element.play().catch(error => {
        if (error.name !== 'AbortError') setEnabled(false);
      });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, suspended]);

  return (
    <header className={styles.hero}>
      <video
        ref={video}
        className={styles.backdrop}
        poster={`${media}/${showreel.poster}.webp`}
        src={`${media}/preview.mp4`}
        preload="none" muted playsInline loop aria-hidden="true"
        onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <div className={styles.intro}>
        <h1 className="display">
          <span>Rascasse <span>Productions</span></span>
        </h1>
        <p>Motorsport films and motion design by Jarrod Low.</p>
        <a className={styles.watch} href={`${media}/showreel.mp4`} onClick={event => open(event, showreel)}>
          <span className={styles.play}><Play /></span>
          Watch showreel
          <span className="mono">{showreel.duration}</span>
        </a>
      </div>
      <div className={styles.transport}>
        {!failed && <div className={styles.timeline} data-controls="">
          <button type="button" aria-label={playing ? 'Pause preview' : 'Play preview'} onClick={() => setEnabled(!playing)}>
            <Play pause={playing} />
          </button>
          <div className={styles.cuts}>
            {cuts.map(({ start, label }, index) => {
              const end = cuts[index + 1]?.start ?? 20;
              const progress = Math.max(0, Math.min((time - start) / (end - start), 1));
              return (
                <button type="button" key={label} aria-label={`Preview ${label}`}
                  aria-current={index === active ? 'true' : undefined} title={label}
                  onClick={() => {
                    video.current!.currentTime = start;
                    setTime(start);
                    setEnabled(true);
                  }}>
                  <span style={{ transform: `scaleX(${progress})` }} />
                </button>
              );
            })}
          </div>
          <span className="mono">{cuts[active]?.label}</span>
        </div>}
        <a href="#work">Explore films <span aria-hidden="true">↓</span></a>
      </div>
    </header>
  );
}

function Gallery({ open }: { open: OpenFilm }) {
  const [list, setList] = useState(false);
  return (
    <section className={styles.work} id="work" aria-labelledby="work-title">
      <div className={styles.heading}>
        <h2 id="work-title" className="display">Selected work</h2>
        <div className={styles.switcher} role="group" aria-label="Gallery layout" data-controls="">
          <button type="button" aria-pressed={!list} onClick={() => setList(false)} aria-label="Grid view">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 1h8v8H1zm10 0h8v8h-8zM1 11h8v8H1zm10 0h8v8h-8z" /></svg>
            <span>Grid</span>
          </button>
          <button type="button" aria-pressed={list} onClick={() => setList(true)} aria-label="List view">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 2h18v3H1zm0 6.5h18v3H1zM1 15h18v3H1z" /></svg>
            <span>List</span>
          </button>
        </div>
      </div>
      <ul className={list ? styles.list : styles.grid}>
        {films.map(film => (
          <li key={film.id}>
            <a className={styles.film} href={`${media}/${film.id}.mp4`} onClick={event => open(event, film)}>
              <div className={styles.still}>
                <img src={`${media}/${film.id}.webp`} alt="" width="1200" height="540" loading="lazy" />
                <span className={styles.play}><Play /></span>
                {!list && <span className={`mono ${styles.duration}`}>{film.duration}</span>}
              </div>
              <h3>{film.title}</h3>
              <span className={styles.category}>{film.type}</span>
              {list && <span className={`mono ${styles.duration}`}>{film.duration}</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Viewer({ film, close }: { film: Film; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    dialog.current!.showModal();
  }, []);

  return (
    <dialog ref={dialog} className={styles.viewer} aria-labelledby="film-title" onClose={close}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <div className={styles.heading}>
          <h2 id="film-title">{film.title}</h2>
          <button type="button" aria-label="Close film" onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" width="22" height="22" aria-hidden="true">
              <path d="m4 4 16 16M20 4 4 20" />
            </svg>
          </button>
        </div>
        <video src={`${media}/${film.id}.mp4`} poster={`${media}/${film.poster ?? film.id}.webp`}
          aria-label={film.title} controls autoPlay playsInline onError={() => setError(true)} />
        {error && <p role="alert">This browser couldn’t play the video. <a href={`${media}/${film.id}.mp4`} download>Download the film</a></p>}
        <div className={styles.notes}>
          <span className="mono">{film.type} · {film.duration}</span>
          <p>{film.description}</p>
        </div>
      </div>
    </dialog>
  );
}

export function ScreeningRoom() {
  const [film, setFilm] = useState<Film | null>(null);

  const open: OpenFilm = (event, selected) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setFilm(selected);
  };

  return (
    <>
      <noscript><style>{'[data-controls] { display: none !important; }'}</style></noscript>
      <Reel open={open} suspended={!!film} />
      <Gallery open={open} />
      {film && <Viewer film={film} close={() => setFilm(null)} />}
    </>
  );
}
