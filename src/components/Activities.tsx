'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  ACTIVITIES,
  ACTIVITY_CATEGORIES,
  ACTIVITY_CATEGORY_META,
  ActivityCategory,
  ActivityItem,
} from '../data/gssData';
import { ActivityCard } from './ActivityCard';
import { DisciplinePlate, ResilientImage, SectionHeading } from './Ornament';

interface ActivitiesProps {
  onEnquireAboutActivity: (activityTitle: string) => void;
  showHeading?: boolean;
}

export const Activities: React.FC<ActivitiesProps> = ({
  onEnquireAboutActivity,
  showHeading = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('All');
  const [activeActivity, setActiveActivity] = useState<ActivityItem | null>(null);

  const filteredActivities =
    selectedCategory === 'All'
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeActivity) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveActivity(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeActivity]);

  const activeCategoryMeta =
    selectedCategory !== 'All' ? ACTIVITY_CATEGORY_META[selectedCategory] : null;

  return (
    <section
      id="activities"
      className={`bg-[#FFFDF8] ${
        showHeading ? 'py-20 sm:py-24 lg:py-28' : 'pt-8 pb-20 sm:pt-10 sm:pb-24 lg:pb-28'
      } border-b border-[#D7C2A5]/70`}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {showHeading && (
          <SectionHeading
            kicker="Confirmed Programme Disciplines"
            title="Discover a World of Experiences"
            subtitle="Every activity is an opportunity to explore a new skill, develop confidence and discover hidden potential."
            align="center"
          />
        )}

        {/* Interactive 6-Category Discovery Bar */}
        <div
          role="tablist"
          aria-label="Filter programme activities by category"
          className={`${
            showHeading ? 'mt-10' : 'mt-2'
          } flex flex-wrap items-center justify-start lg:justify-between gap-2 border-y border-[#D7C2A5]/75 py-4`}
        >
          <div className="flex flex-wrap items-center gap-2">
            {ACTIVITY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === 'All'
                  ? ACTIVITIES.length
                  : ACTIVITIES.filter((a) => a.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-sans font-bold tracking-[0.09em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#4A3025] text-[#FFFDF8]'
                      : 'bg-transparent text-[#4A3025] hover:bg-[#F7F1E7]'
                  }`}
                >
                  {category} <span className="opacity-70 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Context Strip when a specific category is active */}
        {activeCategoryMeta && (
          <div
            className={`mt-6 px-5 py-4 ${activeCategoryMeta.surfaceBg} border border-[#D7C2A5] flex flex-col sm:flex-row sm:items-center justify-between gap-2`}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-lg font-semibold text-[#B08A55]">
                {activeCategoryMeta.numeral}.
              </span>
              <span className="font-serif text-xl font-semibold text-[#38251D]">
                {selectedCategory}
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#B08A55]">
                ·
              </span>
              <span className="text-sm text-[#4A3025]/85 font-sans">
                {activeCategoryMeta.tagline}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#795640] hover:text-[#38251D] self-start sm:self-auto cursor-pointer"
            >
              Show All 17
            </button>
          </div>
        )}

        {/* Asymmetrical Visual Discovery Grid on Desktop (12-col editorial rhythm) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {filteredActivities.map((activity) => {
            const isAsymWide =
              selectedCategory === 'All' && activity.featuredSpan === 'wide';

            const spanClass =
              selectedCategory === 'All'
                ? isAsymWide
                  ? 'sm:col-span-2 lg:col-span-6'
                  : 'sm:col-span-1 lg:col-span-3'
                : filteredActivities.length === 2
                  ? 'sm:col-span-1 lg:col-span-6'
                  : filteredActivities.length === 3
                    ? 'sm:col-span-1 lg:col-span-4'
                    : 'sm:col-span-1 lg:col-span-3';

            return (
              <div key={activity.id} className={`${spanClass} flex`}>
                <ActivityCard
                  activity={activity}
                  onSelect={setActiveActivity}
                  featuredWide={isAsymWide}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Activity Detail Modal */}
      {activeActivity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241610]/75 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
          onClick={() => setActiveActivity(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#FFFDF8] border border-[#D7C2A5] rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveActivity(null)}
              aria-label="Close discipline details"
              className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FFFDF8]/92 text-[#38251D] border border-[#D7C2A5] rounded-sm hover:bg-[#F7F1E7] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full aspect-[16/9] bg-[#E9DCC8] overflow-hidden shrink-0 border-b border-[#D7C2A5]/70">
              {activeActivity.image ? (
                <ResilientImage
                  src={activeActivity.image}
                  alt={activeActivity.imageAlt || activeActivity.title}
                  fallbackTitle={activeActivity.title}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <DisciplinePlate
                  plateId={activeActivity.plateId || 'siddha'}
                  title={activeActivity.title}
                  tone={activeActivity.plateTone || 'parchment'}
                />
              )}
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <p className="text-xs font-sans font-bold tracking-[0.18em] uppercase text-[#795640]">
                {activeActivity.category}
              </p>
              <h3
                id="activity-modal-title"
                className="mt-2 font-serif text-3xl font-semibold text-[#38251D]"
              >
                {activeActivity.title}
              </h3>

              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#4A3025]">
                {activeActivity.detailedDescription}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E9DCC8]">
                <p className="text-xs font-sans font-bold tracking-[0.16em] uppercase text-[#795640] mb-3">
                  Key Developmental Focus
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#38251D] font-sans">
                  {activeActivity.focusAreas.map((area, idx) => (
                    <React.Fragment key={area}>
                      <span>{area}</span>
                      {idx < activeActivity.focusAreas.length - 1 && (
                        <span aria-hidden="true" className="text-[#B08A55]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveActivity(null)}
                  className="px-5 py-3 text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#4A3025] border border-[#D7C2A5] rounded-sm hover:bg-[#F7F1E7] transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeActivity.title;
                    setActiveActivity(null);
                    onEnquireAboutActivity(title);
                  }}
                  className="px-6 py-3 text-xs font-sans font-bold tracking-[0.14em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
                >
                  Enquire About This Discipline
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
