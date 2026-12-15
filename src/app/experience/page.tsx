import type { Metadata } from 'next';
import { ExperienceView } from '@/views/ExperienceView';

export const metadata: Metadata = {
  title: 'GSS Experience',
  description:
    'Every experience shapes a better you. Trace the daily rhythm and journey of Gurukula Samskriti Shibir from dawn stillness to shared fellowship.',
};

export default function ExperiencePage() {
  return <ExperienceView />;
}
