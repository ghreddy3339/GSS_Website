import type { Metadata } from 'next';
import { HomeView } from '@/views/HomeView';

export const metadata: Metadata = {
  title: 'Gurukula Samskriti Shibir — Ekacharya Foundation',
  description:
    'Inward Silence. Outward Dexterity. An immersive journey of self-discovery, discipline, and holistic development rooted in Bharatiya Samskriti by Ekacharya Foundation.',
};

export default function HomePage() {
  return <HomeView />;
}
