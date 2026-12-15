import type { Metadata } from 'next';
import { PhilosophyView } from '@/views/PhilosophyView';

export const metadata: Metadata = {
  title: 'Our Philosophy',
  description:
    'True education shapes not just what we know, but who we become. Discover the four pillars of Gurukula Samskriti Shibir.',
};

export default function PhilosophyPage() {
  return <PhilosophyView />;
}
