'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { IMAGES } from '../data/gssData';
import { HeritageDivider, ResilientImage } from './Ornament';

interface HeroProps {
  onExploreClick: () => void;
  onEnquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onEnquireClick }) => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[82vh] lg:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#38251D]"
    >
      {/* Full-bleed Cinematic Gurukula Dawn Photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroDawn}
          alt="Gurukula students practicing traditional bamboo bow archery and morning meditation beneath an ancient banyan tree"
          fallbackTitle="Gurukula Samskriti Shibir"
          priority
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured warm walnut gradient scrim ensuring WCAG AA readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2A1B14]/70 via-[#38251D]/58 to-[#241610]/86"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(36,22,16,0.42)_100%)]"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural frame lines inside hero */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 lg:inset-10 border border-[#D7C2A5]/22"
        aria-hidden="true"
      />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 sm:px-10 py-20 sm:py-24 text-center">
        <p className="text-xs sm:text-[13px] font-sans font-bold tracking-[0.26em] uppercase text-[#E9DCC8]/90 mb-5">
          Ekacharya Foundation
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[0.06em] text-[#FFFDF8] leading-[1.08]">
          GURUKULA SAMSKRITI SHIBIR
        </h1>

        <HeritageDivider align="center" tone="dark" className="my-6" />

        <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.15rem] text-[#E9DCC8] font-normal tracking-wide leading-snug">
          “Inward Silence. Outward Dexterity.”
        </p>

        <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-[#F7F1E7]/90 font-sans font-light leading-relaxed tracking-[0.015em]">
          An immersive journey of self-discovery, discipline and holistic development, rooted in the
          timeless wisdom of Indian culture.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreClick}
            className="w-full sm:w-auto min-w-[196px] px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#795640] text-[#FFFDF8] border border-[#B08A55]/65 rounded-sm hover:bg-[#8B644B] transition-colors duration-200 whitespace-nowrap cursor-pointer"
          >
            EXPLORE GSS
          </button>
          <button
            type="button"
            onClick={onEnquireClick}
            className="w-full sm:w-auto min-w-[196px] px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#38251D]/55 backdrop-blur-xs text-[#FFFDF8] border border-[#E9DCC8]/70 rounded-sm hover:bg-[#FFFDF8]/14 transition-colors duration-200 whitespace-nowrap cursor-pointer"
          >
            ENQUIRE NOW
          </button>
        </div>

        {/* Supporting Line */}
        <div className="mt-11 flex items-center justify-center gap-3 text-xs sm:text-[13px] font-sans tracking-[0.24em] uppercase text-[#D7C2A5]">
          <span>Discover.</span>
          <span aria-hidden="true" className="text-[#B08A55]">·</span>
          <span>Experience.</span>
          <span aria-hidden="true" className="text-[#B08A55]">·</span>
          <span>Transform.</span>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={onExploreClick}
        aria-label="Scroll to introduction"
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 items-center justify-center w-10 h-10 text-[#E9DCC8]/80 hover:text-[#FFFDF8] transition-colors cursor-pointer"
      >
        <ArrowDown className="w-4 h-4" />
      </button>
    </section>
  );
};
