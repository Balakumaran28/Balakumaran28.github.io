import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#dbd8dc',
};

export const metadata: Metadata = {
  title: 'Balakumaran S S Portfolio Website',
  description:
    'Interactive hand-drawn graphite sketchbook portfolio of Balakumaran S S — Computer Science engineer, full-stack developer, AI researcher, and Chair of IEEE Education Society at KPRIET.',
  authors: [{ name: 'Balakumaran S S', url: 'https://github.com/Balakumaran28' }],
  creator: 'Balakumaran S S',
  publisher: 'Balakumaran S S',
  keywords: [
    'Balakumaran S S',
    'Balakumaran',
    'Portfolio',
    'Computer Science',
    'KPRIET',
    'IEEE Education Society',
    'Full Stack Developer',
    'Graphite Sketchbook',
    'AI Researcher',
    'RHCSA Certified',
    'Software Engineer',
  ],
  metadataBase: new URL('https://balakumaranss.me'),
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: ['/favicon.png'],
    apple: [{ url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  openGraph: {
    title: 'Balakumaran S S Portfolio Website',
    description:
      'Explore an authentic hand-drawn graphite sketchbook portfolio with architectural floor progression, interactive clothesline project gallery, and verified achievements.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Balakumaran S S Portfolio Website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Balakumaran S S Portfolio Website',
    description:
      'Explore an authentic hand-drawn graphite sketchbook portfolio with architectural floor progression, interactive clothesline project gallery, and verified achievements.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
