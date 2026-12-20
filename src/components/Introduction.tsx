'use client';

import React from 'react';
import { IMAGES } from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { ResilientImage, SectionHeading } from './Ornament';

interface IntroductionProps {
  onDiscoverActivities: () => void;
}

export const Introduction: React.FC<IntroductionProps> = ({ onDiscoverActivities }) => {
  return (
    <section
      id="introduction"
      className="relative bg-[#F7F1E7] paper-grain py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]/60"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Narrative */}
          <MotionReveal className="lg:col-span-6 flex flex-col justify-center">
            <SectionHeading
              kicker="Gurukula Samskriti Shibir"
              title="More Than Education. A Way of Life."
              align="left"
            />

            <div className="mt-8 space-y-6 text-[#4A3025] text-base sm:text-[1.0625rem] leading-[1.82] font-sans max-w-[62ch]">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#795640]">
                Gurukula Samskriti Shibir brings together the timeless wisdom of Bharatiya
                Samskriti and the richness of experiential learning. It provides young minds with
                opportunities to discover their potential through physical activities, intellectual
                exploration, cultural learning and practical life skills.
              </p>

              <p className="text-[#4A3025]/85">
                Set within an atmosphere of calm reverence and active vitality, every morning and
                evening is crafted so children experience learning not as memorisation, but as a
                living harmony of body, intellect, and character.
              </p>
            </div>

            {/* Editorial Pull-Quote framed with hairline rules (no thick left borders) */}
            <blockquote className="mt-9 py-6 border-y border-[#D7C2A5] max-w-lg">
              <p className="font-serif italic text-xl sm:text-2xl text-[#38251D] leading-snug">
                “When stillness anchors the mind, every action becomes purposeful, graceful, and
                fearless.”
              </p>
              <footer className="mt-2.5 text-xs font-sans tracking-[0.18em] uppercase text-[#795640]">
                The Gurukula Ethos · Ekacharya Foundation
              </footer>
            </blockquote>

            <div className="mt-9">
              <button
                type="button"
                onClick={onDiscoverActivities}
                className="inline-flex items-center gap-3 px-7 py-3.5 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors duration-150 cursor-pointer"
              >
                Explore the 17 Disciplines
              </button>
            </div>
          </MotionReveal>

          {/* Right Column: Framed Traditional Gurukula Photograph */}
          <MotionReveal delay={0.1} className="lg:col-span-6 flex flex-col">
            <figure className="relative flex-1 flex flex-col bg-[#FFFDF8] p-3 sm:p-4 border border-[#D7C2A5] shadow-[0_8px_30px_rgba(56,37,29,0.06)]">
              <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] lg:min-h-0 overflow-hidden bg-[#E9DCC8]">
                <ResilientImage
                  src={IMAGES.introCourtyard}
                  alt="Children seated cross-legged on woven mats learning attentively in a sunlit traditional Gurukulam veranda"
                  fallbackTitle="Traditional Gurukula Learning"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <figcaption className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-4 text-xs text-[#795640] font-serif italic">
                <span>Fig. 01 — Sunlit veranda learning in the Guru–Shishya tradition</span>
                <span className="font-sans not-italic text-[11px] tracking-[0.16em] uppercase text-[#B08A55] shrink-0">
                  Gurukulam
                </span>
              </figcaption>
            </figure>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
};
