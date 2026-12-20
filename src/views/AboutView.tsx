'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { LifeAtGurukulam } from '@/components/LifeAtGurukulam';
import { MotionReveal } from '@/components/MotionReveal';
import { GurukulaEmblem, HeritageDivider, ResilientImage } from '@/components/Ornament';
import { EditorialHeritageIntro } from '@/components/PageIntroductions';
import { useSite } from '@/context/SiteContext';
import { IMAGES } from '@/data/gssData';

export const AboutView: React.FC = () => {
  const router = useRouter();
  const { openSinglePhoto } = useSite();

  return (
    <>
      <EditorialHeritageIntro
        kicker="THE STORY OF EKACHARYA"
        heading="Preserving Wisdom. Preparing Generations."
        paragraph="Ekacharya Foundation is rooted in the vision of nurturing individuals through the integration of Bharatiya Samskriti, traditional wisdom and holistic education. Through Gurukula Samskriti Shibir, we create meaningful learning experiences that connect children with cultural heritage, timeless values and practical abilities."
        portraitImage={IMAGES.yogaMeditation}
        portraitAlt="Gurukula students seated in serene sunrise meditation within a stone-pillared courtyard"
        overlappingPhrase="Rooted in Bharatiya Samskriti"
        onSecondaryAction={() => router.push('/experience')}
        secondaryActionLabel="Explore the GSS Experience"
      />

      <section className="bg-[#E9DCC8] py-20 sm:py-24 border-b border-[#D7C2A5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <MotionReveal className="lg:col-span-5">
              <figure className="bg-[#FFFDF8] p-3 border border-[#D7C2A5] shadow-[0_8px_28px_rgba(56,37,29,0.06)]">
                <div className="aspect-[4/3] overflow-hidden bg-[#D7C2A5]/40">
                  <ResilientImage
                    src={IMAGES.introCourtyard}
                    alt="Children seated cross-legged listening attentively to an acharya in an open wooden-pillared veranda"
                    fallbackTitle="Guru–Shishya Parampara"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-1 text-xs font-serif italic text-[#795640]">
                  The living dialogue between Acharya and Shishya in an open-air Gurukulam setting.
                </figcaption>
              </figure>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[#795640] mb-3">
                <GurukulaEmblem className="w-8 h-8 text-[#4A3025]" />
                <span className="text-xs font-sans font-bold tracking-[0.22em] uppercase">
                  Our Institutional Ethos
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#38251D] leading-tight">
                Where Timeless Values Meet Living Practice
              </h2>

              <HeritageDivider align="left" tone="light" className="my-5" />

              <p className="text-base sm:text-[1.0625rem] leading-[1.82] text-[#4A3025] font-sans max-w-[60ch]">
                In the classical Indian Gurukula tradition, education was never isolated from daily
                living. Character was forged through reverence, daily rhythm, physical mastery,
                quiet contemplation, and shared fellowship. Ekacharya Foundation carries this ethos
                forward with warmth and clarity for today&apos;s generation.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-[#795640]/25">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#38251D]">Rooted Heritage</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                    Authentic Gurukula rhythms adapted thoughtfully for young learners.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#38251D]">Guided Mentorship</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                    Personal care from dedicated acharyas across physical, mental, and cultural arts.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-[#38251D]">Enduring Values</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                    Humility, gratitude, resilience, and quiet confidence built for life.
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => router.push('/admissions')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
                >
                  <span>Enquire for Admissions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/philosophy')}
                  className="px-6 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#4A3025] text-[#38251D] rounded-sm hover:bg-[#FFFDF8]/60 transition-colors cursor-pointer"
                >
                  Our Philosophy
                </button>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <LifeAtGurukulam onSelectPhoto={openSinglePhoto} />
    </>
  );
};
