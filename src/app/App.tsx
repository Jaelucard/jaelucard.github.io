'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { IntroMedia } from '../config/intro';
import { DetailPanel } from '../components/DetailPanel';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { Navigation } from '../components/Navigation';
import { ResumeOptions } from '../components/Resume';
import { ContactSection } from '../features/contact/ContactSection';
import { ExperienceSection } from '../features/experience/ExperienceSection';
import { LaunchIntro } from '../features/launch-intro/LaunchIntro';
import { useIntroController } from '../features/launch-intro/useIntroController';
import { MarinaBaySection } from '../features/marina-bay/MarinaBaySection';
import { ProjectsSection } from '../features/projects/ProjectsSection';
import { projects } from '../features/projects/projects';
import type { Project } from '../features/projects/types';
import { SkillsSection } from '../features/skills/SkillsSection';
import { SpotifySection } from '../features/spotify/SpotifySection';

const emptyIntroMedia = { desktop: null, mobile: null };

function useProjectPanel() {
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function syncPanel() {
      const project = projects.find((entry) => location.hash === '#project/' + entry.id);
      if (project && !trigger.current) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
        trigger.current = document.querySelector<HTMLButtonElement>('#project-' + project.id);
      }
      setSelected(project ?? null);
    }
    syncPanel();
    window.addEventListener('popstate', syncPanel);
    window.addEventListener('hashchange', syncPanel);
    return () => {
      window.removeEventListener('popstate', syncPanel);
      window.removeEventListener('hashchange', syncPanel);
    };
  }, []);

  useEffect(() => {
    if (selected || !trigger.current) return;
    // Let the browser finish restoring the previous fragment before returning focus.
    const button = trigger.current;
    const frame = requestAnimationFrame(() => {
      button.focus({ preventScroll: true });
      trigger.current = null;
    });
    return () => cancelAnimationFrame(frame);
  }, [selected]);

  function open(project: Project, button: HTMLButtonElement) {
    trigger.current = button;
    history.pushState({ portfolioPanel: project.id }, '', '#project/' + project.id);
    setSelected(project);
  }

  function dismiss() {
    // A shared project link has no board entry to return to in this tab.
    if (history.state?.portfolioPanel === selected?.id) {
      history.back();
    } else {
      history.replaceState(null, '', '#projects');
      setSelected(null);
    }
  }

  return { selected, open, dismiss };
}

export function App({ introMedia = emptyIntroMedia }: { introMedia?: IntroMedia }) {
  const intro = useIntroController(introMedia);
  const panel = useProjectPanel();
  const phase = intro.run?.skipped ? 'skip' : intro.run?.phase;

  return (
    <>
      <div
        className="portfolio-content"
        inert={intro.blocked}
        data-launch-phase={phase}
        data-launch-video={intro.run?.video}
        style={{ '--intro-fade-duration': `${intro.handoffFadeMs}ms` } as CSSProperties}
      >
        <a className="skip" href="#main">Skip to content</a>
        <Navigation />
        <Hero play={intro.replay} />
        <main id="main" ref={intro.mainRef} tabIndex={-1}>
          <ProjectsSection onOpen={panel.open} selectedId={panel.selected?.id ?? null} />
          <ExperienceSection />
          <SkillsSection />
          <MarinaBaySection />
          <SpotifySection />
          <ContactSection />
        </main>
        <Footer onReplayIntro={intro.replay} />
        <ResumeOptions />
      </div>
      {intro.blocked && <LaunchIntro intro={intro} />}
      {!intro.blocked && panel.selected && (
        <DetailPanel key={panel.selected.id} project={panel.selected} onDismiss={panel.dismiss} />
      )}
    </>
  );
}
