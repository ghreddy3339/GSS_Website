import type { Metadata } from 'next';
import { ActivitiesView } from '@/views/ActivitiesView';

export const metadata: Metadata = {
  title: 'Activities',
  description:
    'Explore all 17 confirmed disciplines of Gurukula Samskriti Shibir across traditional skills, inner development, classical arts, Vedic intellect, and sports.',
};

export default function ActivitiesPage() {
  return <ActivitiesView />;
}
