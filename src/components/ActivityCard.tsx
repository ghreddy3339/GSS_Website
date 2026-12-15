'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ACTIVITY_CATEGORY_META, ActivityItem } from '../data/gssData';
import { DisciplinePlate, ResilientImage } from './Ornament';

interface ActivityCardProps {
  activity: ActivityItem;
  onSelect: (activity: ActivityItem) => void;
  featuredWide?: boolean;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onSelect,
  featuredWide = false,
}) => {
  const categoryMeta = ACTIVITY_CATEGORY_META[activity.category];

  return (
    <button
      type="button"
      onClick={() => onSelect(activity)}
      className={`group text-left flex flex-col w-full h-full ${categoryMeta.surfaceBg} border border-[#D7C2A5] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#B08A55] hover:shadow-[0_14px_30px_rgba(56,37,29,0.09)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B08A55]`}
    >
      {/* Subtle Top Category Identity Hairline Accent */}
      <div className={`h-[3px] w-full ${categoryMeta.accentRule}`} aria-hidden="true" />

      {/* Visual Plate or Editorial Photograph */}
      <div
        className={`relative w-full ${
          featuredWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
        } overflow-hidden bg-[#E9DCC8] border-b border-[#D7C2A5]/70`}
      >
        {activity.image ? (
          <ResilientImage
            src={activity.image}
            alt={activity.imageAlt || activity.title}
            fallbackTitle={activity.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <DisciplinePlate
            plateId={activity.plateId || 'siddha'}
            title={activity.title}
            tone={activity.plateTone || 'parchment'}
          />
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-sans font-bold tracking-[0.16em] uppercase">
            <span className={categoryMeta.kickerColor}>{activity.category}</span>
            <span className="font-serif text-xs text-[#B08A55]">{categoryMeta.numeral}</span>
          </div>

          <h3
            className={`mt-2 font-serif font-semibold text-[#38251D] leading-snug group-hover:text-[#795640] transition-colors ${
              featuredWide ? 'text-2xl sm:text-[1.65rem]' : 'text-[1.38rem]'
            }`}
          >
            {activity.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4A3025]/88 font-sans">
            {activity.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#D7C2A5]/70 flex items-center justify-between text-xs font-sans font-bold tracking-[0.12em] uppercase text-[#795640] group-hover:text-[#38251D] transition-colors">
          <span>Explore Discipline</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
};
