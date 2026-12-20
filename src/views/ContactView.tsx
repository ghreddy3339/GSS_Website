'use client';

import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Compass, MapPin } from 'lucide-react';
import { MotionReveal } from '@/components/MotionReveal';
import { HeritageDivider } from '@/components/Ornament';
import { PersonalConnectionIntro } from '@/components/PageIntroductions';

export const ContactView: React.FC = () => {
  const router = useRouter();
  const contactNameRef = useRef<HTMLInputElement>(null);

  const handleRequestDirections = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      contactNameRef.current?.focus();
    }, 350);
  };

  return (
    <>
      <PersonalConnectionIntro
        onGoToAdmissions={() => router.push('/admissions')}
        formRef={contactNameRef}
      />

      <section className="bg-[#E9DCC8] py-20 sm:py-24 border-b border-[#D7C2A5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-sans font-bold tracking-[0.22em] uppercase text-[#795640]">
                  Campus Location
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#38251D]">
                  Finding Ekacharya Foundation
                </h2>
                <HeritageDivider align="left" tone="light" className="mt-4" />
              </div>

              <button
                type="button"
                onClick={handleRequestDirections}
                className="self-start md:self-auto px-6 py-3 text-xs font-sans font-bold tracking-[0.15em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
              >
                Request Campus Directions
              </button>
            </div>

            <div className="relative bg-[#FFFDF8] p-3 sm:p-4 border border-[#D7C2A5] shadow-[0_12px_32px_rgba(56,37,29,0.07)]">
              <div className="relative w-full min-h-[340px] sm:min-h-[400px] bg-[#EFE4D3] overflow-hidden flex items-center justify-center p-6 sm:p-10">
                <svg
                  viewBox="0 0 1200 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none"
                  aria-hidden="true"
                >
                  {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="460"
                      stroke="#795640"
                      strokeOpacity="0.11"
                      strokeWidth="1"
                    />
                  ))}
                  {[92, 184, 276, 368].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="1200"
                      y2={y}
                      stroke="#795640"
                      strokeOpacity="0.11"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d="M-40 310C140 240 280 340 460 270C640 200 790 290 980 215C1080 175 1160 190 1240 165"
                    stroke="#B08A55"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M-40 170C180 120 330 220 530 160C720 105 880 190 1080 130C1140 112 1190 115 1240 105"
                    stroke="#795640"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M-40 390C200 350 380 420 620 355C840 295 990 365 1240 320"
                    stroke="#795640"
                    strokeOpacity="0.22"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="600"
                    cy="230"
                    r="118"
                    stroke="#B08A55"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="600"
                    cy="230"
                    r="180"
                    stroke="#795640"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 max-w-md w-full bg-[#FFFDF8]/96 backdrop-blur-xs border border-[#B08A55]/60 p-7 sm:p-8 text-center shadow-[0_12px_32px_rgba(56,37,29,0.12)]">
                  <div className="mx-auto inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[#4A3025] text-[#FFFDF8] mb-4">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-sans font-bold tracking-[0.2em] uppercase text-[#795640]">
                    Campus Map Placeholder
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#38251D]">
                    Ekacharya Foundation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A3025]/88 font-sans">
                    Official campus location pin and route directions will be published here once
                    final venue details are released. Registered parents receive complete venue
                    directions directly from our Admissions Office.
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#E9DCC8] flex items-center justify-center gap-2 text-xs font-sans tracking-[0.14em] uppercase text-[#795640]">
                    <Compass className="w-4 h-4 text-[#B08A55]" aria-hidden="true" />
                    <span>Gurukula Samskriti Shibir Campus</span>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
};
