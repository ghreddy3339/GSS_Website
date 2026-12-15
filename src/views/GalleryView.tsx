'use client';

import React from 'react';
import { Gallery } from '@/components/Gallery';
import { VisualExhibitionIntro } from '@/components/PageIntroductions';
import { useSite } from '@/context/SiteContext';

export const GalleryView: React.FC = () => {
  const { openLightbox } = useSite();

  return (
    <>
      <VisualExhibitionIntro
        kicker="Visual Exhibition · Gurukula Samskriti Shibir"
        heading="Moments That Become Memories."
        subtitle="A curated photographic exhibition capturing quiet concentration, traditional skill, athletic grace, classical rhythm, and fellowship across the Gurukulam."
      />

      <Gallery showHeading={false} exhibitionSurface onOpenLightbox={openLightbox} />
    </>
  );
};
