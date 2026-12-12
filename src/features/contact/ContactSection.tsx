import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { Resume } from '../../components/Resume';

const email = 'workjarrodlow@gmail.com';
const mailto = 'mailto:' + email;

function selectAndCopy(address: HTMLAnchorElement) {
  const selection = window.getSelection();
  if (!selection) return 'Copy unavailable';
  selection.selectAllChildren(address);
  try {
    if (document.execCommand('copy')) {
      selection.removeAllRanges();
      return 'Copied';
    }
  } catch {
    // Leave the address selected for manual copying when clipboard access is blocked.
  }
  return 'Address selected';
}

export function ContactSection() {
  const address = useRef<HTMLAnchorElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const [label, setLabel] = useState('Copy address');

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel('Copied');
    } catch {
      if (!address.current) return;
      setLabel(selectAndCopy(address.current));
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setLabel('Copy address'), 2300);
  }

  return (
    <section id="contact" className="section contact">
      <h2 className="display">Let’s talk</h2>
      <p>
        I’m looking for an AI applications or backend internship in Hangzhou, Shanghai, Shenzhen or
        Suzhou. I can start in February or March 2027 and stay for 4 to 6 months.
      </p>
      <a ref={address} className="address" href={mailto}>{email}</a>
      <div className="actions">
        <a className="pill solid" href={mailto}>Email me</a>
        <button type="button" className="pill" onClick={copyAddress} aria-live="polite">
          <Icon kind="copy" />{label}
        </button>
        <Resume />
      </div>
    </section>
  );
}
