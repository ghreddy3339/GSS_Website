'use client';

import React from 'react';
import { Compass, Feather, Flame, Shield } from 'lucide-react';
import { PhilosophyPillar } from '../data/gssData';

interface FeatureCardProps {
  pillar: PhilosophyPillar;
}

const ICON_MAP = {
  shield: Shield,
  compass: Compass,
  flame: Flame,
  feather: Feather,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ pillar }) => {
  const Icon = ICON_MAP[pillar.iconName];

  return (
    <article className="group relative flex flex-col justify-between bg-[#FFFDF8] border border-[#D7C2A5] p-7 sm:p-8 rounded-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#B08A55] hover:shadow-[0_12px_28px_rgba(56,37,29,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center justify-center w-11 h-11 rounded-sm bg-[#F7F1E7] border border-[#D7C2A5]/80 text-[#795640] group-hover:bg-[#4A3025] group-hover:text-[#FFFDF8] group-hover:border-[#4A3025] transition-colors duration-200">
            <Icon className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <span className="font-serif text-xl font-medium text-[#B08A55] tabular-nums">
            {pillar.index}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-semibold text-[#38251D] leading-snug">
          {pillar.title}
        </h3>

        <div className="w-10 h-px bg-[#B08A55]/60 my-4 transition-all duration-200 group-hover:w-16" />

        <p className="text-[15px] leading-relaxed text-[#4A3025]/85 font-sans">
          {pillar.description}
        </p>
      </div>
    </article>
  );
};
