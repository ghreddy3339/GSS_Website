'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { BackToTop } from '@/components/BackToTop';
import { Footer } from '@/components/Footer';
import { LightboxModal } from '@/components/Gallery';
import { Navbar } from '@/components/Navbar';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { SiteProvider, useSite } from '@/context/SiteContext';

const ShellInner: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const { lightboxState, closeLightbox, navigateLightbox } = useSite();

  const handleEnquireClick = () => {
    router.push('/admissions');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E7] text-[#38251D]">
      <Navbar onEnquireClick={handleEnquireClick} />

      <main className="flex-1">{children}</main>

      <Footer onEnquireClick={handleEnquireClick} />

      <BackToTop />

      <WhatsAppButton />

      {lightboxState && (
        <LightboxModal
          photos={lightboxState.photos}
          currentIndex={lightboxState.index}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </div>
  );
};

export const SiteShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <SiteProvider>
      <ShellInner>{children}</ShellInner>
    </SiteProvider>
  );
};
