'use client';

import { useRef, useState, type CSSProperties } from 'react';
import '../components/classification.css';
import { INTRO_CONFIG, type IntroMedia } from '../config/intro';
import { DetailPanel } from '../components/DetailPanel';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navigation } from '../components/Navigation';
import { Ticker } from '../components/Ticker';
import { ContactSection } from '../features/contact/ContactSection';
import { ExperienceSection } from '../features/experience/ExperienceSection';
import { LaunchIntro } from '../features/launch-intro/LaunchIntro';
import { useIntroController } from '../features/launch-intro/useIntroController';
import { MarinaBaySection } from '../features/marina-bay/MarinaBaySection';
import type { Recordings, SaveRecording } from '../features/lap/telemetry';
import { timingProject } from '../features/projects/projects';
import { ProjectsSection } from '../features/projects/ProjectsSection';
import type { Project } from '../features/projects/types';
import { SkillsSection } from '../features/skills/SkillsSection';
import { SpotifySection } from '../features/spotify/SpotifySection';
import { useReveal } from '../hooks/useReveal';

const emptyIntroMedia = { desktop: null, mobile: null };

export function App({ introMedia = emptyIntroMedia }: { introMedia?: IntroMedia }) {
  useReveal();
  const intro = useIntroController(introMedia);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [recording, setRecording] = useState<Recordings | null>(null);
  // The car keeps moving after the line. Pausing on the next straight
  // must never erase the lap the driver just finished.
  const saveRun: SaveRecording = (frames, complete) => setRecording(previous =>
    complete ? { lap: frames } : { ...previous, partial: frames });
  const [startPlaying, setStartPlaying] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openProject(project: Project, trigger: HTMLButtonElement, play = false) {
    triggerRef.current = trigger;
    setStartPlaying(play);
    setSelectedProject(project);
  }

  function replayLap(trigger: HTMLButtonElement) {
    openProject(timingProject, trigger, true);
  }

  const phase = intro.run?.skipped ? 'skip' : intro.run?.phase;
  const matchesRecordedHero = intro.run?.video === 'legacy' && !intro.run.skipped;
  const quoteIndex = intro.capture || matchesRecordedHero ? INTRO_CONFIG.captureQuoteIndex : undefined;

  return (
    <>
      <div
        className="portfolio-content"
        inert={intro.blocked}
        data-launch-phase={phase}
        data-launch-video={intro.run?.video}
        style={{ '--intro-fade-duration': `${intro.handoffFadeMs}ms` } as CSSProperties}
      >
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation />
        <Hero quoteIndex={quoteIndex} onReplay={replayLap} trace={recording?.lap ?? recording?.partial} />
        <main id="main" ref={intro.mainRef} tabIndex={-1}>
          <Ticker />
          <ProjectsSection onOpen={openProject} selectedId={selectedProject?.id ?? null} />
          <SkillsSection onOpen={openProject} />
          <ExperienceSection />
          <SpotifySection />
          <MarinaBaySection onRecording={saveRun} canReplay={!!recording} onReplay={replayLap} />
          <ContactSection />
        </main>
        <Footer onReplayIntro={intro.replay} />
      </div>
      {intro.blocked && <LaunchIntro intro={intro} />}
      {selectedProject && (
        <DetailPanel
          project={selectedProject}
          onSelect={setSelectedProject}
          recording={recording}
          startPlaying={startPlaying}
          trigger={triggerRef.current}
          onDismiss={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
