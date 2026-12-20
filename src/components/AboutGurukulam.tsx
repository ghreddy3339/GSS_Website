'use client';

import React from 'react';
import { IMAGES } from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { GurukulaEmblem, ResilientImage, SectionHeading } from './Ornament';

interface AboutGurukulamProps {
  onEnquireClick: () => void;
}

export const AboutGurukulam: React.FC<AboutGurukulamProps> = ({ onEnquireClick }) => {
  return (
    <section
      id="about"
      className="bg-[#E9DCC8] py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Framed Heritage Photograph */}
          <MotionReveal className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 flex flex-col bg-[#FFFDF8] p-3.5 border border-[#D7C2A5] shadow-[0_10px_30px_rgba(56,37,29,0.07)]">
              <div className="relative flex-1 min-h-[320px] lg:min-h-0 overflow-hidden bg-[#D7C2A5]/40">
                <ResilientImage
                  src={IMAGES.yogaMeditation}
                  alt="Students seated in disciplined sunrise meditation inside a traditional stone-pillared Gurukulam courtyard"
                  fallbackTitle="Ekacharya Foundation"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3.5 pb-1 px-1 flex items-center justify-between text-xs text-[#795640]">
                <span className="font-serif italic">Bharatiya Samskriti · Living Tradition</span>
                <span className="font-sans text-[11px] tracking-[0.16em] uppercase text-[#B08A55]">
                  Ekacharya
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Institutional Vision */}
          <MotionReveal delay={0.1} className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4 text-[#795640]">
              <GurukulaEmblem className="w-8 h-8 text-[#4A3025]" />
              <span className="text-xs font-sans font-bold tracking-[0.22em] uppercase">
                About Ekacharya Foundation
              </span>
            </div>

            <SectionHeading
              title="Preserving Wisdom. Preparing Generations."
              align="left"
            />

            <div className="mt-7 space-y-5 text-base sm:text-[1.0625rem] leading-[1.82] text-[#4A3025] font-sans max-w-[62ch]">
              <p>
                Ekacharya Foundation is rooted in the vision of nurturing individuals through the
                integration of Bharatiya Samskriti, traditional wisdom and holistic education.
              </p>
              <p>
                Through Gurukula Samskriti Shibir, we aim to create meaningful learning experiences
                that connect children with cultural heritage, timeless values and practical
                abilities.
              </p>
            </div>

            {/* Three quiet unboxed heritage commitments separated by hairline rules */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-[#795640]/25">
              <div>
                <p className="font-serif text-xl font-semibold text-[#38251D]">Rooted Heritage</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                  Authentic Gurukula rhythms adapted with care for today’s young learners.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#38251D]">Guided Mentorship</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                  Personal attention from dedicated teachers across physical, mental, and cultural arts.
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#38251D]">Enduring Values</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/85">
                  Humility, gratitude, resilience, and quiet confidence built for life.
                </p>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors duration-150 cursor-pointer"
              >
                Connect With Admissions
              </button>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
