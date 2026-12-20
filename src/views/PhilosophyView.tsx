'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { PhilosophyManifestoIntro } from '@/components/PageIntroductions';
import { Philosophy } from '@/components/Philosophy';
import { WhyChooseGSS } from '@/components/WhyChooseGSS';

export const PhilosophyView: React.FC = () => {
  const router = useRouter();

  return (
    <>
      <PhilosophyManifestoIntro
        kicker="THE PHILOSOPHY OF EKACHARYA FOUNDATION"
        statementLines={[
          'True Education Shapes',
          'Not Just What We Know,',
          'But Who We Become.',
        ]}
        introduction="At Gurukula Samskriti Shibir, education is not reduced to classrooms or examinations. Guided by the living ideal of Inward Silence and Outward Dexterity, every practice harmonizes inner stillness with purposeful mastery in the world."
        themes={[
          { label: 'Character', note: 'Integrity, humility & reverence' },
          { label: 'Discipline', note: 'Daily rhythm & self-mastery' },
          { label: 'Wisdom', note: 'Clarity rooted in heritage' },
          { label: 'Dexterity', note: 'Poise in mind, body & craft' },
        ]}
      />

      <Philosophy />
      <WhyChooseGSS />

      <section className="bg-[#F7F1E7] py-16 border-b border-[#D7C2A5]">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="font-serif italic text-2xl sm:text-3xl text-[#38251D]">
            See how this philosophy unfolds across seventeen curated disciplines.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => router.push('/activities')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
            >
              <span>Explore Activities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => router.push('/experience')}
              className="w-full sm:w-auto px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#4A3025] text-[#38251D] rounded-sm hover:bg-[#E9DCC8]/60 transition-colors cursor-pointer"
            >
              View GSS Experience
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
