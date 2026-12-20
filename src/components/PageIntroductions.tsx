'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { ExperienceMilestone } from '../data/gssData';
import { LightboxPhoto } from './Gallery';
import { GurukulaEmblem, HeritageDivider, ResilientImage } from './Ornament';

/* ============================================================================
 * VARIANT 1 — ABOUT US: EDITORIAL HERITAGE INTRODUCTION
 * ========================================================================== */
interface EditorialHeritageIntroProps {
  kicker: string;
  heading: string;
  paragraph: string;
  portraitImage: string;
  portraitAlt: string;
  overlappingPhrase: string;
  onSecondaryAction?: () => void;
  secondaryActionLabel?: string;
}

export const EditorialHeritageIntro: React.FC<EditorialHeritageIntroProps> = ({
  kicker,
  heading,
  paragraph,
  portraitImage,
  portraitAlt,
  overlappingPhrase,
  onSecondaryAction,
  secondaryActionLabel,
}) => {
  const reduced = useReducedMotion();

  return (
    <section className="relative bg-[#F7F1E7] paper-grain pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#D7C2A5] overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Magazine Column */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-sans font-bold tracking-[0.26em] uppercase text-[#795640]">
              {kicker}
            </p>

            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold text-[#38251D] leading-[1.08] tracking-tight">
              {heading}
            </h1>

            <HeritageDivider align="left" tone="light" className="my-7" />

            <p className="text-base sm:text-lg leading-[1.85] text-[#4A3025]/90 font-sans max-w-[58ch]">
              {paragraph}
            </p>

            <div className="mt-10 pt-7 border-t border-[#D7C2A5] flex flex-col sm:flex-row sm:items-center justify-between gap-5 max-w-xl">
              <div className="text-xs font-sans tracking-[0.18em] uppercase text-[#795640]">
                <span>Ekacharya Foundation</span>
                <span aria-hidden="true" className="mx-2 text-[#B08A55]">
                  ·
                </span>
                <span>Bharatiya Samskriti</span>
              </div>

              {onSecondaryAction && secondaryActionLabel && (
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#38251D] hover:text-[#795640] transition-colors group cursor-pointer"
                >
                  <span className="border-b border-[#B08A55] pb-0.5">{secondaryActionLabel}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Tall Portrait with Overlapping Warm Beige Panel */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative pb-8 sm:pb-10 lg:pl-4"
          >
            <div className="relative bg-[#FFFDF8] p-3 sm:p-3.5 border border-[#D7C2A5] shadow-[0_14px_38px_rgba(56,37,29,0.09)]">
              <div className="relative aspect-[3/4] max-h-[540px] w-full overflow-hidden bg-[#E9DCC8]">
                <ResilientImage
                  src={portraitImage}
                  alt={portraitAlt}
                  fallbackTitle={overlappingPhrase}
                  priority
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Overlapping Warm Beige Heritage Panel */}
            <div className="relative sm:absolute sm:bottom-0 sm:-left-6 lg:-left-10 mt-4 sm:mt-0 max-w-[290px] bg-[#E9DCC8] border border-[#B08A55]/60 px-6 py-5 shadow-[0_10px_28px_rgba(56,37,29,0.12)]">
              <div className="flex items-center gap-3">
                <GurukulaEmblem className="w-7 h-7 text-[#4A3025] shrink-0" />
                <div>
                  <p className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-[#795640]">
                    Living Tradition
                  </p>
                  <p className="mt-0.5 font-serif text-lg sm:text-xl font-semibold text-[#38251D] leading-snug">
                    {overlappingPhrase}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 2 — OUR PHILOSOPHY: TYPOGRAPHY-LED PHILOSOPHY MANIFESTO
 * ========================================================================== */
interface PhilosophyManifestoIntroProps {
  kicker: string;
  statementLines: [string, string, string];
  introduction: string;
  themes: { label: string; note: string }[];
}

export const PhilosophyManifestoIntro: React.FC<PhilosophyManifestoIntroProps> = ({
  kicker,
  statementLines,
  introduction,
  themes,
}) => {
  const reduced = useReducedMotion();

  return (
    <section className="relative bg-[#F7F1E7] py-20 sm:py-24 lg:py-32 border-b border-[#D7C2A5] overflow-hidden">
      {/* Subtle Decorative Mandala-Inspired Architectural Rings */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 640 640"
          fill="none"
          className="w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] text-[#B08A55]/22"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={reduced ? undefined : { duration: 140, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="320" cy="320" r="298" stroke="currentColor" strokeWidth="0.9" />
          <circle
            cx="320"
            cy="320"
            r="268"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="4 8"
          />
          <circle cx="320" cy="320" r="218" stroke="currentColor" strokeWidth="0.7" />
          <circle
            cx="320"
            cy="320"
            r="164"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeDasharray="2 6"
          />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 320 320)`}>
              <path
                d="M320 52C334 94 334 128 320 156C306 128 306 94 320 52Z"
                stroke="currentColor"
                strokeWidth="0.65"
              />
            </g>
          ))}
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-10 text-center">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-xs font-sans font-bold tracking-[0.26em] uppercase text-[#795640]"
        >
          {kicker}
        </motion.p>

        {/* Oversized Editorial Manifesto Statement */}
        <h1 className="mt-7 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.35rem] font-medium text-[#38251D] leading-[1.09] tracking-[-0.01em]">
          {statementLines.map((line, idx) => (
            <motion.span
              key={line}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 * (idx + 1), ease: [0.16, 1, 0.3, 1] }}
              className={`block ${idx === 2 ? 'italic text-[#795640]' : ''}`}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <HeritageDivider align="center" tone="light" className="my-8" />

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mx-auto max-w-2xl text-base sm:text-lg leading-[1.85] text-[#4A3025]/90 font-sans"
        >
          {introduction}
        </motion.p>

        {/* Four Small Thematic Elements — Minimal Architectural Bar */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="mt-14 mx-auto max-w-4xl border-y border-[#D7C2A5] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D7C2A5]/80 bg-[#FFFDF8]/65 backdrop-blur-[2px]"
        >
          {themes.map((theme, idx) => (
            <div key={theme.label} className="px-5 py-6 text-center">
              <p className="font-serif text-sm text-[#B08A55] tabular-nums">0{idx + 1}</p>
              <p className="mt-1 font-serif text-2xl font-semibold text-[#38251D]">{theme.label}</p>
              <p className="mt-1 text-xs font-sans text-[#795640] leading-relaxed">{theme.note}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 3 — ACTIVITIES: SPLIT EDITORIAL DISCOVERY INTRO
 * ========================================================================== */
interface SplitDiscoveryIntroProps {
  kicker: string;
  words: [string, string, string];
  introduction: string;
  disciplineCount: number;
  realmCount: number;
}

export const SplitDiscoveryIntro: React.FC<SplitDiscoveryIntroProps> = ({
  kicker,
  words,
  introduction,
  disciplineCount,
  realmCount,
}) => {
  const reduced = useReducedMotion();

  return (
    <section className="bg-[#FFFDF8] pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E9DCC8]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Split Display Heading Left */}
          <div className="lg:col-span-7">
            <p className="text-xs font-sans font-bold tracking-[0.24em] uppercase text-[#795640]">
              {kicker}
            </p>
            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold text-[#38251D] leading-[1.03] tracking-tight">
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-block mr-4"
              >
                {words[0]}
              </motion.span>
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="inline-block italic font-normal text-[#795640] mr-4"
              >
                {words[1]}
              </motion.span>
              <motion.span
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="inline-block"
              >
                {words[2]}
              </motion.span>
            </h1>
          </div>

          {/* Editorial Introduction & Realm Summary Right */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-[#D7C2A5]"
          >
            <p className="text-base sm:text-[1.0625rem] leading-[1.8] text-[#4A3025]/90 font-sans">
              {introduction}
            </p>
            <div className="mt-5 flex items-center gap-3 text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
              <span className="tabular-nums">{disciplineCount} Confirmed Disciplines</span>
              <span aria-hidden="true" className="text-[#B08A55]">
                ·
              </span>
              <span className="tabular-nums">{realmCount} Realms of Growth</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 4 — GSS EXPERIENCE: JOURNEY TIMELINE (HORIZONTAL DESKTOP / VERTICAL MOBILE)
 * ========================================================================== */
interface JourneyTimelineIntroProps {
  kicker: string;
  heading: string;
  subtitle: string;
  milestones: ExperienceMilestone[];
  onSelectPhoto: (photo: LightboxPhoto) => void;
}

export const JourneyTimelineIntro: React.FC<JourneyTimelineIntroProps> = ({
  kicker,
  heading,
  subtitle,
  milestones,
  onSelectPhoto,
}) => {
  const reduced = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToMilestone = (index: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, index));
    setActiveIndex(clamped);
    const container = scrollContainerRef.current;
    if (!container) return;
    const targetCard = container.querySelector<HTMLElement>(`[data-milestone="${clamped}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section className="bg-[#F7F1E7] paper-grain pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#D7C2A5]">
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Header + Step Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#D7C2A5]">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-sans font-bold tracking-[0.24em] uppercase text-[#795640]">
              {kicker}
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold text-[#38251D] leading-[1.08]">
              {heading}
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A3025]/88 font-sans">
              {subtitle}
            </p>
          </motion.div>

          {/* Desktop Timeline Stepper Controls */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 mr-2">
              {milestones.map((m, idx) => (
                <button
                  key={m.step}
                  type="button"
                  onClick={() => scrollToMilestone(idx)}
                  aria-label={`Jump to stage ${m.step}: ${m.title}`}
                  className={`px-2.5 py-1.5 text-xs font-serif font-semibold tabular-nums rounded-sm border transition-colors cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-[#4A3025] text-[#FFFDF8] border-[#4A3025]'
                      : 'bg-[#FFFDF8] text-[#4A3025] border-[#D7C2A5] hover:border-[#B08A55]'
                  }`}
                >
                  {m.step}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToMilestone(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous journey stage"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#FFFDF8] text-[#38251D] border border-[#D7C2A5] rounded-sm hover:border-[#B08A55] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToMilestone(activeIndex + 1)}
              disabled={activeIndex === milestones.length - 1}
              aria-label="Next journey stage"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#4A3025] text-[#FFFDF8] border border-[#4A3025] rounded-sm hover:bg-[#38251D] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DESKTOP HORIZONTAL CONNECTED EDITORIAL TIMELINE (lg+) */}
        <div className="hidden lg:block mt-12 relative">
          {/* Continuous Horizontal Connecting Antique Gold Rail */}
          <div
            className="pointer-events-none absolute top-[23px] left-6 right-6 h-px bg-[#B08A55]/55"
            aria-hidden="true"
          />

          <div
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#B08A55 #E9DCC8' }}
          >
            {milestones.map((item, idx) => (
              <article
                key={item.step}
                data-milestone={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                className="snap-start shrink-0 w-[410px] xl:w-[440px] flex flex-col"
              >
                {/* Numbered Architectural Marker on the Rail */}
                <div className="flex items-center gap-4 mb-6">
                  <span
                    className={`relative z-10 inline-flex items-center justify-center w-12 h-12 rounded-sm font-serif text-lg font-semibold tabular-nums border transition-colors duration-200 ${
                      activeIndex === idx
                        ? 'bg-[#4A3025] text-[#FFFDF8] border-[#4A3025]'
                        : 'bg-[#FFFDF8] text-[#38251D] border-[#B08A55]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-xs font-sans font-bold tracking-[0.2em] uppercase text-[#795640]">
                    {item.phase}
                  </span>
                </div>

                {/* Editorial Card */}
                <div className="flex-1 flex flex-col bg-[#FFFDF8] border border-[#D7C2A5] p-4 rounded-sm transition-all duration-200 hover:border-[#B08A55] hover:shadow-[0_14px_30px_rgba(56,37,29,0.08)]">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPhoto({
                        image: item.image,
                        title: item.title,
                        caption: item.summary,
                        alt: item.alt,
                        category: item.phase,
                      })
                    }
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-[#E9DCC8] cursor-pointer"
                    aria-label={`View larger photograph of ${item.title}`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 bg-[#FFFDF8]/90 text-[#38251D] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="pt-5 px-2 pb-2 flex flex-1 flex-col justify-between">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-[#38251D] leading-snug">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-[1.78] text-[#4A3025]/88 font-sans">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-3.5 border-t border-[#E9DCC8] flex items-center justify-between text-xs font-sans tracking-[0.14em] uppercase text-[#795640]">
                      <span>Essence</span>
                      <span className="font-bold text-[#38251D]">{item.takeaway}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET VERTICAL CONNECTED TIMELINE (< lg) */}
        <div className="lg:hidden mt-10 relative pl-10 sm:pl-12">
          {/* Vertical Connecting Antique Gold Rail */}
          <div
            className="pointer-events-none absolute top-3 bottom-3 left-[19px] sm:left-[23px] w-px bg-[#B08A55]/55"
            aria-hidden="true"
          />

          <div className="space-y-9">
            {milestones.map((item) => (
              <article key={item.step} className="relative">
                {/* Numbered Node on Vertical Rail */}
                <span className="absolute -left-10 sm:-left-12 top-0 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-[#4A3025] text-[#FFFDF8] border border-[#B08A55] rounded-sm font-serif text-base font-semibold tabular-nums">
                  {item.step}
                </span>

                <div className="bg-[#FFFDF8] border border-[#D7C2A5] p-3.5 sm:p-5 rounded-sm">
                  <p className="text-[11px] font-sans font-bold tracking-[0.18em] uppercase text-[#795640]">
                    {item.phase}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#38251D]">
                    {item.title}
                  </h2>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPhoto({
                        image: item.image,
                        title: item.title,
                        caption: item.summary,
                        alt: item.alt,
                        category: item.phase,
                      })
                    }
                    className="mt-4 block w-full aspect-[16/10] overflow-hidden bg-[#E9DCC8] cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </button>

                  <p className="mt-4 text-sm leading-[1.78] text-[#4A3025]/90 font-sans">
                    {item.summary}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E9DCC8] flex items-center justify-between text-xs font-sans tracking-[0.14em] uppercase text-[#795640]">
                    <span>Essence</span>
                    <span className="font-bold text-[#38251D]">{item.takeaway}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 5 — GALLERY: VISUAL EXHIBITION INTRO
 * ========================================================================== */
interface VisualExhibitionIntroProps {
  kicker: string;
  heading: string;
  subtitle: string;
}

export const VisualExhibitionIntro: React.FC<VisualExhibitionIntroProps> = ({
  kicker,
  heading,
  subtitle,
}) => {
  const reduced = useReducedMotion();

  return (
    <section className="bg-[#F7F1E7] paper-grain pt-16 pb-8 sm:pt-24 sm:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-xs font-sans font-bold tracking-[0.26em] uppercase text-[#795640]">
            {kicker}
          </p>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-medium text-[#38251D] leading-[1.08] tracking-tight">
            {heading}
          </h1>
          <HeritageDivider align="center" tone="light" className="my-6" />
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A3025]/88 font-sans">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 6 — ADMISSIONS: ELEGANT CENTERED REGISTRATION INVITATION
 * ========================================================================== */
interface CenteredInvitationIntroProps {
  kicker: string;
  heading: string;
  supportingText: string;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
}

export const CenteredInvitationIntro: React.FC<CenteredInvitationIntroProps> = ({
  kicker,
  heading,
  supportingText,
  onPrimaryCta,
  onSecondaryCta,
}) => {
  const reduced = useReducedMotion();

  return (
    <section className="bg-[#FFFDF8] py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8 text-center">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center"
        >
          <GurukulaEmblem className="w-12 h-12 text-[#4A3025] mb-5" />

          <p className="text-xs font-sans font-bold tracking-[0.26em] uppercase text-[#795640]">
            {kicker}
          </p>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[4rem] font-semibold text-[#38251D] leading-[1.1]">
            {heading}
          </h1>

          <HeritageDivider align="center" tone="light" className="my-7" />

          <p className="max-w-2xl text-base sm:text-lg lg:text-xl leading-[1.82] text-[#4A3025]/90 font-sans font-light">
            {supportingText}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="w-full sm:w-auto px-9 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors duration-150 cursor-pointer"
            >
              ENQUIRE FOR ADMISSIONS
            </button>
            <button
              type="button"
              onClick={onSecondaryCta}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase border border-[#D7C2A5] text-[#4A3025] rounded-sm hover:bg-[#F7F1E7] transition-colors duration-150 cursor-pointer"
            >
              <span>Admission Guidelines</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ============================================================================
 * VARIANT 7 — CONTACT US: PERSONAL CONNECTION ASYMMETRIC INTRO & FORM
 * ========================================================================== */
interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

async function submitContactCorrespondence(payload: ContactFormPayload): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_API_URL;
  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !data.ok) {
      throw new Error(data.error || 'Unable to send message. Please try again.');
    }
    return;
  }

  await new Promise((resolve) => setTimeout(resolve, 350));
}

interface PersonalConnectionIntroProps {
  onGoToAdmissions: () => void;
  formRef?: React.RefObject<HTMLInputElement | null>;
}

export const PersonalConnectionIntro: React.FC<PersonalConnectionIntroProps> = ({
  onGoToAdmissions,
  formRef,
}) => {
  const reduced = useReducedMotion();
  const [channelNotice, setChannelNotice] = useState<string | null>(null);
  const [formData, setFormData] = useState<ContactFormPayload>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: ContactFormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please enter your message (at least 8 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactCorrespondence(formData);
      setSubmittedName(formData.name.trim());
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 text-sm font-sans bg-[#F7F1E7]/55 text-[#38251D] placeholder:text-[#795640]/55 border rounded-sm transition-colors focus:outline-none focus:border-[#4A3025] focus:bg-[#FFFDF8]';

  return (
    <section className="bg-[#F7F1E7] paper-grain pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-[#D7C2A5]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Asymmetric Column: Warm Welcome & Institutional Contact Details */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-sans font-bold tracking-[0.24em] uppercase text-[#795640]">
              Ekacharya Foundation · Correspondence
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#38251D] leading-[1.09]">
              We&apos;d Love to Hear From You.
            </h1>

            <HeritageDivider align="left" tone="light" className="my-6" />

            <p className="text-base leading-[1.82] text-[#4A3025]/90 font-sans max-w-md">
              Whether you have questions about Gurukula Samskriti Shibir, programme disciplines, or
              would like to speak with our team, we welcome every parent enquiry with warmth and
              care.
            </p>

            {/* Contact Info List (respectful non-fabricated placeholders) */}
            <dl className="mt-9 border-t border-[#D7C2A5] divide-y divide-[#D7C2A5]/80">
              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B08A55] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                    Address
                  </dt>
                  <dd className="mt-1 text-sm text-[#38251D] font-sans leading-relaxed">
                    Ekacharya Foundation Campus
                    <span className="block text-xs text-[#795640] mt-0.5">
                      Official campus address details to be updated
                    </span>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B08A55] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                    Phone
                  </dt>
                  <dd className="mt-1 text-sm text-[#38251D] font-sans leading-relaxed">
                    Admissions Office Helpline
                    <span className="block text-xs text-[#795640] mt-0.5">
                      Official contact number placeholder to be updated
                    </span>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#B08A55] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm text-[#38251D] font-sans leading-relaxed">
                    Official Correspondence Desk
                    <span className="block text-xs text-[#795640] mt-0.5">
                      Official email address placeholder to be updated
                    </span>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Media Links */}
            <div className="mt-6 pt-6 border-t border-[#D7C2A5]">
              <p className="text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                Connect With Us
              </p>
              <div className="mt-3.5 flex items-center gap-3">
                {[
                  { label: 'Instagram', icon: Instagram },
                  { label: 'YouTube', icon: Youtube },
                  { label: 'Facebook', icon: Facebook },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      setChannelNotice(
                        `Official Ekacharya Foundation ${label} updates will be linked here.`
                      )
                    }
                    aria-label={`Ekacharya Foundation ${label}`}
                    className="inline-flex items-center justify-center w-10 h-10 bg-[#FFFDF8] border border-[#D7C2A5] text-[#4A3025] rounded-sm hover:border-[#4A3025] hover:bg-[#4A3025] hover:text-[#FFFDF8] transition-colors cursor-pointer"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
              {channelNotice && (
                <p className="mt-2.5 text-xs text-[#795640] font-sans" role="status">
                  {channelNotice}
                </p>
              )}

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onGoToAdmissions}
                  className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-[0.15em] uppercase text-[#38251D] hover:text-[#795640] transition-colors cursor-pointer"
                >
                  <span className="border-b border-[#B08A55] pb-0.5">
                    Looking for Student Admissions? Open Admissions Form
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Asymmetric Column: Elegant Contact Form */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#FFFDF8] border border-[#D7C2A5] p-6 sm:p-10 rounded-sm shadow-[0_12px_32px_rgba(56,37,29,0.06)]">
              {submittedName ? (
                <div role="status" aria-live="polite" className="py-8">
                  <div className="inline-flex items-center gap-2 text-[#795640] mb-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B08A55]" aria-hidden="true" />
                    <span className="text-xs font-sans font-bold tracking-[0.18em] uppercase">
                      Message Sent
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-semibold text-[#38251D]">
                    Thank You, {submittedName}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#4A3025]/90 font-sans">
                    We have received your message. Our team at Ekacharya Foundation will respond to
                    your correspondence shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="mt-7 px-6 py-3 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="pb-5 mb-7 border-b border-[#E9DCC8]">
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#38251D]">
                      Send Us a Message
                    </h2>
                    <p className="mt-1.5 text-sm text-[#795640] font-sans">
                      Share your question or note below and our office will reply personally.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] mb-2"
                      >
                        Name *
                      </label>
                      <input
                        ref={formRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={`${inputClass} ${
                          errors.name ? 'border-[#A64432]' : 'border-[#D7C2A5]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9C3A28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`${inputClass} ${
                          errors.email ? 'border-[#A64432]' : 'border-[#D7C2A5]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9C3A28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Contact phone number"
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputClass} tabular-nums ${
                          errors.phone ? 'border-[#A64432]' : 'border-[#D7C2A5]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9C3A28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] mb-2"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g., Programme Enquiry"
                        aria-invalid={Boolean(errors.subject)}
                        className={`${inputClass} ${
                          errors.subject ? 'border-[#A64432]' : 'border-[#D7C2A5]'
                        }`}
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9C3A28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message or question for Ekacharya Foundation..."
                        aria-invalid={Boolean(errors.message)}
                        className={`${inputClass} resize-y ${
                          errors.message ? 'border-[#A64432]' : 'border-[#D7C2A5]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9C3A28]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#795640] font-sans">
                      All enquiries are attended to personally by our office.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] disabled:opacity-65 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isSubmitting ? 'Sending...' : 'Submit Message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
