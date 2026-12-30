import type { Metadata, Viewport } from 'next';
import { Navigation } from '../../components/Navigation';
import { rascasseInstagram, rascassePath } from '../../features/contact/rascasse';
import { media } from './films';
import { ScreeningRoom } from './ScreeningRoom';
import styles from './studio.module.css';

const title = 'Rascasse Productions · Jarrod Low';
const description = 'Motorsport films and motion design by Jarrod Low. Watch the climb at Spa-Francorchamps, a wet race at Sepang and the Marina logo animation.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: rascassePath },
  icons: { icon: `${media}/symbol.svg` },
  openGraph: {
    title, description, type: 'website', url: rascassePath,
    images: [{ url: `${media}/share.jpg`, width: 1200, height: 630, alt: 'A car approaching Eau Rouge on a wet track at Spa-Francorchamps' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${media}/share.jpg`] },
};

export const viewport: Viewport = { themeColor: '#101010', colorScheme: 'dark' };

export default function Rascasse() {
  return (
    <div className={styles.studio} id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation studio />
      <main id="main" tabIndex={-1}>
        <ScreeningRoom />
        <section className={styles.about} aria-labelledby="about-studio">
          <img width="820" height="729" src={`${media}/lens.webp`} alt="Two red racing lines reflected in a cinema lens" loading="lazy" />
          <div>
            <h2 id="about-studio" className="display">The studio</h2>
            <p>Named after the corner in Monaco, Rascasse Productions draws inspiration from the way motorsport and cinema play with our sense of time.</p>
            <p>An entire lap can pass in a blur. The last second before the lights go out can feel endless.</p>
            <p>What would it feel like to experience a race the way a driver remembers it?</p>
          </div>
        </section>
      </main>
      <footer className={styles.contact} id="contact">
        <div>
          <img src={`${media}/symbol.svg`} alt="" width="52" height="52" />
          <h2 className="display">Let’s make something.</h2>
        </div>
        <div className={styles.links}>
          <a href="mailto:workjarrodlow@gmail.com">workjarrodlow@gmail.com <span aria-hidden="true">↗</span></a>
          <a href={rascasseInstagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          <a href="/#top">Back to Jarrod’s portfolio <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
