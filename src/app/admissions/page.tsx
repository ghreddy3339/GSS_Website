import type { Metadata } from 'next';
import { AdmissionsView } from '@/views/AdmissionsView';

export const metadata: Metadata = {
  title: 'Admissions',
  description:
    'Begin your child’s Gurukula journey. Review eligibility, registration process, guidelines, parent FAQs, and submit an admissions enquiry.',
};

export default function AdmissionsPage() {
  return <AdmissionsView />;
}
