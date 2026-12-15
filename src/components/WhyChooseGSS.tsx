'use client';

import React from 'react';
import { WHY_CHOOSE_ITEMS } from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './Ornament';

export const WhyChooseGSS: React.FC = () => {
  return (
    <section
      id="why-gss"
      className="bg-[#E9DCC8] py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <MotionReveal>
          <SectionHeading
            kicker="Why Choose GSS"
            title="Not Just What Children Learn. How They Grow."
            subtitle="Designed to nurture quiet self-assurance, real-world capability, and rooted character across every facet of childhood."
            align="center"
          />
        </MotionReveal>

        {/* Alternating Surface Blocks */}
        <div className="mt-14 border border-[#D7C2A5] divide-y divide-[#D7C2A5]">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const isAlt = idx % 2 === 1;
            return (
              <MotionReveal key={item.number} delay={idx * 0.05}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center px-6 sm:px-10 lg:px-12 py-9 sm:py-11 transition-colors ${
                    isAlt ? 'bg-[#F7F1E7]' : 'bg-[#FFFDF8]'
                  }`}
                >
                  {/* Editorial Numeral & Sub-caption */}
                  <div className="lg:col-span-5 flex items-baseline gap-5">
                    <span className="font-serif text-4xl sm:text-5xl font-light text-[#B08A55] tabular-nums leading-none shrink-0">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#38251D] leading-snug">
                        {item.heading}
                      </h3>
                      <p className="mt-1 text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Subtle Vertical Hairline on Desktop */}
                  <div
                    className="hidden lg:block lg:col-span-1 h-14 w-px bg-[#D7C2A5] mx-auto"
                    aria-hidden="true"
                  />

                  {/* Narrative Body */}
                  <div className="lg:col-span-6">
                    <p className="text-base sm:text-[1.0625rem] leading-[1.78] text-[#4A3025]/90 font-sans max-w-[60ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
