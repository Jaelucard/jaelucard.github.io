import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { INTRO_BOOT_SCRIPT } from '../config/intro';
import '../styles/global.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://jarrodlow.com'),
  title: 'Jarrod Low — Portfolio',
  description: 'Jarrod Low, Computer Science and Design student at SUTD, on exchange in Hangzhou. Computer vision, LLM evaluation, and systems projects.',
  alternates: { canonical: '/' },
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title: 'Jarrod Low · AI Engineer',
    description: 'Computer vision, LLM evaluation, and systems projects from an SUTD Computer Science and Design student in Hangzhou.',
    url: '/',
    images: '/assets/og.png',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#E8112D', colorScheme: 'light' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/archivo-poster.woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <noscript>
          <style>{`
            .hero .hero-play, .car-caption button, .project-heading p, .classification-list, .skill-hint, button.chip,
            .ticker, .nav-logo, .nav-toggle, .footer-replay, .mb-briefing button,
            .mb-briefing .mb-control-summary, .mb-briefing .mb-small, .classification-open,
            .radio-quote-cell, .nav-cta-mobile { display: none !important; }
            .poster .cells { grid-template-columns: 1fr 1.5fr; }
            @media (max-width: 720px) {
              #nav { position: relative; display: block; }
              #nav-menu { position: static; display: flex; flex-direction: row; flex-wrap: wrap; gap: 0 16px; padding: 0; justify-content: flex-start; }
              #nav-menu li { border: none; display: block; }
              #nav-menu a { font-size: 10px; letter-spacing: .07em; }
              .hero { min-height: auto; padding-top: 50px; }
            }
          `}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
