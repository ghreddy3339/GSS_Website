'use client';

import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/gssData';
import { FeatureCard } from './FeatureCard';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './Ornament';

export const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="bg-[#E9DCC8] py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <MotionReveal>
          <SectionHeading
            kicker="Our Philosophy"
            title="Education Beyond the Classroom"
            align="center"
          />

          <div className="mt-7 mx-auto max-w-3xl text-center space-y-4 text-base sm:text-[1.0625rem] leading-[1.8] text-[#4A3025] font-sans">
            <p>
              We believe that true education extends beyond textbooks and examinations. It is about
              developing character, cultivating discipline, strengthening the body, sharpening the
              intellect and nurturing a deeper understanding of life.
            </p>
            <p className="font-serif italic text-xl sm:text-2xl text-[#38251D] pt-1">
              At GSS, learning becomes an experience that shapes not only what children know, but
              also who they become.
            </p>
          </div>
        </MotionReveal>

        {/* Four Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.title} delay={idx * 0.06} className="h-full flex">
              <FeatureCard pillar={pillar} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
