'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { LightboxPhoto } from '@/components/Gallery';

interface LightboxState {
  photos: LightboxPhoto[];
  index: number;
}

interface SiteContextValue {
  prefillMessage: string;
  clearPrefillMessage: () => void;
  enquireAboutActivity: (activityTitle: string) => void;
  lightboxState: LightboxState | null;
  openLightbox: (photos: LightboxPhoto[], startIndex: number) => void;
  openSinglePhoto: (photo: LightboxPhoto) => void;
  closeLightbox: () => void;
  navigateLightbox: (nextIndex: number) => void;
}

const SiteContext = createContext<SiteContextValue>({
  prefillMessage: '',
  clearPrefillMessage: () => {},
  enquireAboutActivity: () => {},
  lightboxState: null,
  openLightbox: () => {},
  openSinglePhoto: () => {},
  closeLightbox: () => {},
  navigateLightbox: () => {},
});

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [prefillMessage, setPrefillMessage] = useState<string>('');
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);

  const clearPrefillMessage = useCallback(() => {
    setPrefillMessage('');
  }, []);

  const enquireAboutActivity = useCallback(
    (activityTitle: string) => {
      setPrefillMessage(
        `I would like to learn more about ${activityTitle} and upcoming admissions for Gurukula Samskriti Shibir.`
      );
      router.push('/admissions#admissions');
    },
    [router]
  );

  const openLightbox = useCallback((photos: LightboxPhoto[], startIndex: number) => {
    setLightboxState({ photos, index: startIndex });
  }, []);

  const openSinglePhoto = useCallback((photo: LightboxPhoto) => {
    setLightboxState({ photos: [photo], index: 0 });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const navigateLightbox = useCallback((nextIndex: number) => {
    setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null));
  }, []);

  return (
    <SiteContext.Provider
      value={{
        prefillMessage,
        clearPrefillMessage,
        enquireAboutActivity,
        lightboxState,
        openLightbox,
        openSinglePhoto,
        closeLightbox,
        navigateLightbox,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite(): SiteContextValue {
  return useContext(SiteContext);
}
