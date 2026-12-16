import type { Metadata } from 'next';
import { Bricolage_Grotesque, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';

// ---------------------------------------------------------------------------
// Fonts are self-hosted: `next/font/google` downloads the files at build time
// and serves them from our own origin, so a visitor's browser never contacts
// Google and no IP address leaves the site. Each exposes a CSS variable that
// the `--font-*` design tokens in globals.css point at.
// ---------------------------------------------------------------------------

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
  axes: ['opsz'],
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'Cybersecurity Study Hub',
  description:
    'A friendly, hands-on collection of cybersecurity cheatsheets for learning Linux security from the ground up.',
  referrer: 'strict-origin-when-cross-origin',
};

// GitHub Pages cannot send custom response headers. A <meta> CSP is the only
// enforcement channel available here. Note: frame-ancestors is ignored when
// delivered via <meta>; clickjacking needs header-capable hosting or a proxy.
const contentSecurityPolicy =
  process.env.NODE_ENV === 'production'
    ? [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'none'",
        "manifest-src 'self'",
      ].join('; ')
    : null;

// Best-effort fallback for the clickjacking header we cannot set on GitHub Pages.
// It complements, but does not replace, a frame-ancestors response header.
const frameGuardScript = `(function(){try{if(window.top!==window.self){window.top.location=window.self.location;}}catch(e){document.documentElement.style.display='none';}})();`;

// Applied before paint so the saved theme never flashes the wrong colours.
const themeScript = `(function(){try{var t=localStorage.getItem('csh-theme')||'light';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {contentSecurityPolicy ? (
          <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        ) : null}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: frameGuardScript }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
