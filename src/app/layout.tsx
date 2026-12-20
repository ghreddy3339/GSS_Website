import type { Metadata } from 'next';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Gurukula Samskriti Shibir — Ekacharya Foundation',
    template: '%s | Gurukula Samskriti Shibir — Ekacharya Foundation',
  },
  description:
    'Inward Silence. Outward Dexterity. An immersive journey of self-discovery, discipline, and holistic development rooted in Bharatiya Samskriti by Ekacharya Foundation.',
  openGraph: {
    title: 'Gurukula Samskriti Shibir — Ekacharya Foundation',
    description:
      'Inward Silence. Outward Dexterity. An immersive journey of self-discovery, discipline, and holistic development rooted in Bharatiya Samskriti by Ekacharya Foundation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gurukula Samskriti Shibir — Ekacharya Foundation',
    description:
      'Inward Silence. Outward Dexterity. An immersive journey of self-discovery, discipline, and holistic development rooted in Bharatiya Samskriti by Ekacharya Foundation.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Lato:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F7F1E7] text-[#38251D] antialiased selection:bg-[#B08A55]/25 selection:text-[#38251D]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
