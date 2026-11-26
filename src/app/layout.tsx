import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Amrit — Tech Enthusiast · Web Developer · Content Creator',
  description:
    "Amrit's personal portfolio — an ambitious builder who thrives on open-source, mastering tools, and building in public. Explore projects like ShikshaMitra, QuickDraft.ui, and ZertOS.",
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Amrit — Portfolio',
    description: 'Tech Enthusiast · Web Developer · Content Creator',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
