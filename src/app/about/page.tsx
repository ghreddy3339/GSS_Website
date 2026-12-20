import type { Metadata } from 'next';
import { AboutView } from '@/views/AboutView';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'The Story of Ekacharya Foundation — preserving timeless wisdom and preparing generations through Bharatiya Samskriti and Gurukula Samskriti Shibir.',
};

export default function AboutPage() {
  return <AboutView />;
}
