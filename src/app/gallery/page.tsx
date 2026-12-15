import type { Metadata } from 'next';
import { GalleryView } from '@/views/GalleryView';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Moments that become memories — a visual exhibition of Gurukula Samskriti Shibir activities, sports, cultural arts, and Gurukulam life.',
};

export default function GalleryPage() {
  return <GalleryView />;
}
