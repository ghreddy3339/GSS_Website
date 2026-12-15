'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { LifeAtGurukulam } from '@/components/LifeAtGurukulam';
import { JourneyTimelineIntro } from '@/components/PageIntroductions';
import { useSite } from '@/context/SiteContext';
import { EXPERIENCE_TIMELINE } from '@/data/gssData';

export const ExperienceView: React.FC = () => {
  const router = useRouter();
  const { openSinglePhoto } = useSite();

  return (
    <>
      <JourneyTimelineIntro
        kicker="The GSS Experience · Daily Rhythm & Growth"
        heading="Every Experience Shapes a Better You."
        subtitle="From sunrise meditation and open-veranda discourses to martial discipline, equestrian poise, and evening fellowship—trace how each stage of the Gurukula journey nurtures the whole child."
        milestones={EXPERIENCE_TIMELINE}
        onSelectPhoto={openSinglePhoto}
      />

      <LifeAtGurukulam onSelectPhoto={openSinglePhoto} />

      <section className="bg-[#E9DCC8] py-16 sm:py-20 border-b border-[#D7C2A5]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="text-xs font-sans font-bold tracking-[0.22em] uppercase text-[#795640]">
            Inward Silence · Outward Dexterity
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#38251D]">
            Ready to Explore the Full Spectrum of GSS?
          </h2>
          <p className="mt-3 text-base text-[#4A3025]/88 font-sans leading-relaxed">
            Discover all seventeen confirmed programme disciplines or connect directly with our
            admissions desk.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => router.push('/activities')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
            >
              <span>Explore 17 Activities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => router.push('/admissions')}
              className="w-full sm:w-auto px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#4A3025] text-[#38251D] rounded-sm hover:bg-[#FFFDF8]/65 transition-colors cursor-pointer"
            >
              Begin Admissions Enquiry
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
