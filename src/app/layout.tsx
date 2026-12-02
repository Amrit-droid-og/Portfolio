import type { Metadata, Viewport } from 'next';
import { Outfit, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/providers/ThemeProvider';
import ErrorBoundary from '@/components/ErrorBoundary';
import CommandPaletteLoader from '@/components/CommandPaletteLoader';
import projectsData from '@/data/projects.json';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/+$/, '');

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var r;if(s==='editorial'||s==='midnight'||s==='nordic'||s==='ember'){r=s;}else if(s==='system'){r=window.matchMedia('(prefers-color-scheme: dark)').matches?'midnight':'editorial';}else{r='editorial';}document.documentElement.setAttribute('data-theme',r);document.documentElement.style.colorScheme=(r==='midnight'||r==='ember')?'dark':'light';}catch(e){}})();`;

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Amrit Prasad Panda',
  url: SITE_URL,
  jobTitle: 'Frontend Engineer & Full-Stack Web Developer',
  sameAs: ['https://github.com/Amrit-droid-og'],
  knowsAbout: [
    'React',
    'TypeScript',
    'Three.js',
    'WebGL',
    'Firebase',
    'Node.js',
    'JavaScript',
    'Tailwind CSS',
  ],
};

export const metadata: Metadata = {
  title: 'Amrit Prasad Panda — Creative Technologist & Full-Stack Developer',
  description:
    'Portfolio of Amrit Prasad Panda — Creative Technologist and Full-Stack Developer focused on WebGL 3D graphics, voxel engines, real-time Firebase systems, and open-source tools.',
  icons: {
    icon: '/favicon.svg',
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Amrit Prasad Panda',
    title: 'Amrit Prasad Panda — Portfolio',
    description: 'Creative Technologist & Full-Stack Developer',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Amrit Prasad Panda — Creative Technologist & Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amrit Prasad Panda — Portfolio',
    description: 'Creative Technologist & Full-Stack Developer',
    images: [`${SITE_URL}/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
};

const TECH_FILTERS = Array.from(
  new Set(projectsData.flatMap((p) => p.techStack))
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <ErrorBoundary>
            {children}
            <CommandPaletteLoader techFilters={TECH_FILTERS} />
          </ErrorBoundary>
        </ThemeProvider>
      </body>
    </html>
  );
}
