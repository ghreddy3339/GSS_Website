import type { Metadata } from 'next';
import { ContactView } from '@/views/ContactView';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Connect with Ekacharya Foundation for Gurukula Samskriti Shibir enquiries, correspondence, and campus directions.',
};

export default function ContactPage() {
  return <ContactView />;
}
