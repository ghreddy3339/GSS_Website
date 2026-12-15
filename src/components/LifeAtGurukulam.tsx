'use client';

import React from 'react';
import { LIFE_MOMENTS, LifeMoment } from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { ResilientImage, SectionHeading } from './Ornament';

interface LifeAtGurukulamProps {
  onSelectPhoto: (photo: { image: string; title: string; caption: string; alt: string }) => void;
}

export const LifeAtGurukulam: React.FC<LifeAtGurukulamProps> = ({ onSelectPhoto }) => {
  const handleSelect = (moment: LifeMoment) => {
    onSelectPhoto({
      image: moment.image,
      title: moment.title,
      caption: moment.caption,
      alt: moment.alt,
    });
  };

  return (
    <section
      id="life-at-gurukulam"
      className="bg-[#F7F1E7] paper-grain py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]/70"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <MotionReveal>
          <SectionHeading
            kicker="Life at Gurukulam"
            title="Learning That Becomes Living."
            subtitle="From structured daily routines to the joy of discovering new skills, every experience contributes to a child's journey."
            align="center"
          />
        </MotionReveal>

        {/* Curated 6-Frame Museum Editorial Photo Layout */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {LIFE_MOMENTS.map((moment, idx) => (
            <MotionReveal
              key={moment.figure}
              delay={idx * 0.05}
              className={`${moment.spanClass} flex`}
            >
              <button
                type="button"
                onClick={() => handleSelect(moment)}
                className="group text-left flex flex-col w-full bg-[#FFFDF8] p-3 sm:p-3.5 border border-[#D7C2A5] rounded-sm transition-all duration-200 hover:border-[#B08A55] hover:shadow-[0_12px_28px_rgba(56,37,29,0.08)] cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#E9DCC8]">
                  <ResilientImage
                    src={moment.image}
                    alt={moment.alt}
                    fallbackTitle={moment.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="pt-4 pb-1.5 px-1.5 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                      <span>{moment.figure}</span>
                      <span aria-hidden="true" className="text-[#B08A55]">
                        ·
                      </span>
                      <span>{moment.category}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#38251D] group-hover:text-[#795640] transition-colors">
                      {moment.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3025]/80 font-sans">
                      {moment.caption}
                    </p>
                  </div>
                </div>
              </button>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
