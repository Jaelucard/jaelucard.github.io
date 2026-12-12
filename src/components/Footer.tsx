export function Footer({ onReplayIntro }: { onReplayIntro: () => void }) {
  return (
    <footer className="wrap">
      <a href="#top" className="word">JAR<span>ROD</span></a>
      <a href="https://github.com/Jaelucard" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/jarrod-low/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <button type="button" onClick={onReplayIntro}>Replay intro</button>
      <span>Hangzhou · UTC+8</span>
    </footer>
  );
}
