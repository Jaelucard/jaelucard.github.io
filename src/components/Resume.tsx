import { useRef } from 'react';
import { Icon } from './Icon';

export function Resume() {
  return (
    <button
      className="pill resumeTrigger"
      aria-haspopup="dialog"
      aria-controls="resumes"
      onClick={() => document.querySelector<HTMLDialogElement>('#resumes')?.showModal()}
    >
      <Icon kind="file" />
      Résumé <span>EN / 中文</span>
    </button>
  );
}
export function ResumeOptions() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <dialog
      id="resumes"
      ref={dialog}
      className="resumes"
      aria-labelledby="resumeLabel"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <article>
        <div className="cap">
          <span className="tag">
            Jarrod Low Chan Sian <span lang="zh"> · 刘承宪</span>
          </span>
          <button aria-label="Close résumés" onClick={() => dialog.current?.close()}>
            Close <Icon kind="close" />
          </button>
        </div>
        <div className="choices">
          <h2 id="resumeLabel" className="display">
            Résumés
          </h2>
          {[
            [
              '/resumes/Jarrod-Low-Resume-EN.pdf',
              'EN',
              'English',
              'Systems & hardware',
              'tetriSH, RhythMania, Aura Wall',
            ],
            [
              '/resumes/Jarrod-Low-Resume-ZH.pdf',
              'ZH',
              '中文',
              'AI 应用与后端开发',
              'Elo、LLM Eval Lab、小明',
            ],
          ].map(([src, code, lang, topic, work]) => (
            <a
              key={lang}
              className="version"
              href={src}
              download={src.split('/').pop()}
              aria-label={'Download ' + lang + ' résumé PDF'}
            >
              <div lang={code.toLowerCase()}>
                <span className="tag">{lang}</span>
                <h3>{topic}</h3>
                <p>{work}</p>
              </div>
              <div className="pdf">
                PDF{' '}
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </article>
    </dialog>
  );
}
