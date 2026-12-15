'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { FeatureCard } from '@/components/FeatureCard';
import { Hero } from '@/components/Hero';
import { Introduction } from '@/components/Introduction';
import { MotionReveal } from '@/components/MotionReveal';
import { HeritageDivider, ResilientImage, SectionHeading } from '@/components/Ornament';
import { ACTIVITIES, PHILOSOPHY_PILLARS } from '@/data/gssData';

export const HomeView: React.FC = () => {
  const router = useRouter();

  const featuredActivities = ACTIVITIES.filter((a) =>
    ['dhanur-vidya', 'horse-riding', 'yoga-meditation', 'bharatanatyam'].includes(a.id)
  );

  const handleExploreIntro = () => {
    const el = document.querySelector('#introduction');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Hero
        onExploreClick={handleExploreIntro}
        onEnquireClick={() => router.push('/admissions')}
      />

      <Introduction onDiscoverActivities={() => router.push('/activities')} />

      {/* Curated Philosophy Preview */}
      <section className="bg-[#E9DCC8] py-20 sm:py-24 border-b border-[#D7C2A5]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <MotionReveal>
            <SectionHeading
              kicker="Our Philosophy"
              title="Education Beyond the Classroom"
              subtitle="True education extends beyond textbooks—nurturing character, discipline, physical poise, intellect, and timeless cultural grounding."
              align="center"
            />
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <MotionReveal key={pillar.title} delay={idx * 0.05} className="h-full flex">
                <FeatureCard pillar={pillar} />
              </MotionReveal>
            ))}
          </div>

          <div className="mt-11 text-center">
            <button
              type="button"
              onClick={() => router.push('/philosophy')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#4A3025] text-[#38251D] rounded-sm hover:bg-[#4A3025] hover:text-[#FFFDF8] transition-colors duration-150 cursor-pointer"
            >
              <span>Read Our Full Philosophy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Curated Featured Disciplines Preview */}
      <section className="bg-[#FFFDF8] py-20 sm:py-24 border-b border-[#D7C2A5]/70">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <MotionReveal>
            <SectionHeading
              kicker="17 Confirmed Disciplines"
              title="Discover a World of Experiences"
              subtitle="From Dhanur Vidya and Kalari Payattu to Classical Arts, Vedic Mathematics, and Siddha Samadhi—every activity awakens hidden potential."
              align="center"
            />
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredActivities.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.06} className="h-full flex">
                <button
                  type="button"
                  onClick={() => router.push('/activities')}
                  className="group text-left flex flex-col w-full bg-[#F7F1E7] border border-[#D7C2A5] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#B08A55] hover:shadow-[0_12px_26px_rgba(56,37,29,0.08)] cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9DCC8] border-b border-[#D7C2A5]/60">
                    {item.image && (
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#38251D] group-hover:text-[#795640] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3025]/85 font-sans">
                      {item.shortDescription}
                    </p>
                  </div>
                </button>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-11 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => router.push('/activities')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors duration-150 cursor-pointer"
            >
              <span>Explore All 17 Activities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => router.push('/gallery')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#4A3025] text-[#38251D] rounded-sm hover:bg-[#F7F1E7] transition-colors duration-150 cursor-pointer"
            >
              <span>View Gallery</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Admissions & Heritage Invitation Band */}
      <section className="bg-[#38251D] dark-grain text-[#E9DCC8] py-20 sm:py-24 border-b border-[#B08A55]/25">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <MotionReveal>
            <p className="text-xs font-sans font-bold tracking-[0.24em] uppercase text-[#B08A55]">
              GURUKULA SAMSKRITI SHIBIR
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#FFFDF8] leading-[1.15]">
              Give Your Child an Experience Beyond the Ordinary.
            </h2>
            <HeritageDivider align="center" tone="dark" className="my-6" />
            <p className="mx-auto max-w-2xl text-base sm:text-lg leading-[1.8] text-[#E9DCC8]/90 font-sans font-light">
              Let them experience the wisdom of tradition, the joy of discovery and the strength of
              discipline.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => router.push('/admissions')}
                className="w-full sm:w-auto px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#B08A55] text-[#241610] rounded-sm hover:bg-[#C39C66] transition-colors duration-150 cursor-pointer"
              >
                ENQUIRE FOR ADMISSIONS
              </button>
              <button
                type="button"
                onClick={() => router.push('/experience')}
                className="w-full sm:w-auto px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#E9DCC8]/65 text-[#FFFDF8] rounded-sm hover:bg-[#FFFDF8]/10 transition-colors duration-150 cursor-pointer"
              >
                Explore GSS Experience
              </button>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
};
