'use client';

import React, { useState } from 'react';
import { PlateArtworkId } from '../data/gssData';

interface EmblemProps {
  className?: string;
}

/** Minimal architectural Gurukula lotus-arch emblem */
export const GurukulaEmblem: React.FC<EmblemProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.65" />
    <circle cx="24" cy="24" r="18.5" stroke="#B08A55" strokeWidth="0.9" strokeDasharray="2 2.5" />
    {/* Traditional Indian temple arch silhouette */}
    <path
      d="M14 33V23.5C14 17.8 18.2 13.8 24 11C29.8 13.8 34 17.8 34 23.5V33"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    {/* Subtle deepam flame / lotus bud */}
    <path
      d="M24 16.5C24 16.5 27.2 20.4 27.2 23.3C27.2 25.1 25.8 26.5 24 26.5C22.2 26.5 20.8 25.1 20.8 23.3C20.8 20.4 24 16.5 24 16.5Z"
      stroke="#B08A55"
      strokeWidth="1.4"
    />
    {/* Grounding base line */}
    <path d="M12.5 33H35.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M17 36.2H31" stroke="#B08A55" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

interface DividerProps {
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

/** Subtle architectural hairline ornament inspired by sandstone carvings */
export const HeritageDivider: React.FC<DividerProps> = ({
  align = 'center',
  tone = 'light',
  className = '',
}) => {
  const lineColor = tone === 'dark' ? 'bg-[#B08A55]/45' : 'bg-[#B08A55]/60';
  const diamondStroke = tone === 'dark' ? '#D7C2A5' : '#B08A55';

  return (
    <div
      className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : 'justify-start'} ${className}`}
      aria-hidden="true"
    >
      {align === 'center' && <span className={`h-px w-12 sm:w-16 ${lineColor}`} />}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1.5L14.5 8L8 14.5L1.5 8L8 1.5Z"
          stroke={diamondStroke}
          strokeWidth="1.1"
        />
        <circle cx="8" cy="8" r="2" fill={diamondStroke} />
      </svg>
      <span className={`h-px w-12 sm:w-16 ${lineColor}`} />
    </div>
  );
};

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
  className = '',
}) => {
  const isDark = tone === 'dark';
  return (
    <div
      className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {kicker && (
        <p
          className={`text-xs tracking-[0.22em] uppercase font-sans font-bold mb-3 ${
            isDark ? 'text-[#D7C2A5]' : 'text-[#795640]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] tracking-tight ${
          isDark ? 'text-[#FFFDF8]' : 'text-[#38251D]'
        }`}
      >
        {title}
      </h2>
      <HeritageDivider align={align} tone={tone} className="mt-5" />
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-[1.0625rem] leading-relaxed font-sans ${
            isDark ? 'text-[#E9DCC8]/90' : 'text-[#4A3025]/85'
          } ${align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

/** Zero-Broken-Image Policy resilient image wrapper */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9DCC8] text-[#4A3025] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <GurukulaEmblem className="w-12 h-12 text-[#795640] mb-3" />
        <p className="font-serif text-lg font-medium">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface DisciplinePlateProps {
  plateId: PlateArtworkId;
  title: string;
  tone?: 'parchment' | 'walnut';
}

/**
 * Museum-grade fine-line archival engraving plates for secondary discipline slots.
 * Crafted with sandstone/manuscript aesthetics — crisp architectural geometry, never cartoons.
 */
export const DisciplinePlate: React.FC<DisciplinePlateProps> = ({
  plateId,
  title,
  tone = 'parchment',
}) => {
  const isWalnut = tone === 'walnut';
  const bgClass = isWalnut ? 'bg-[#3B261E]' : 'bg-[#EFE4D4]';
  const strokePrimary = isWalnut ? '#E9DCC8' : '#4A3025';
  const strokeAccent = '#B08A55';
  const subtleStroke = isWalnut ? 'rgba(215, 194, 165, 0.22)' : 'rgba(121, 86, 64, 0.22)';

  const renderArtwork = () => {
    switch (plateId) {
      case 'kalari':
        return (
          <g>
            {/* Traditional curved Kalari shield (Paricha) & crossed wooden staves */}
            <circle cx="120" cy="78" r="34" stroke={strokeAccent} strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="120" cy="78" r="22" stroke={strokePrimary} strokeWidth="1.5" />
            <circle cx="120" cy="78" r="6" stroke={strokeAccent} strokeWidth="1.4" />
            <path d="M74 114L166 42" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M74 42L166 114" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M120 34V46M120 110V122" stroke={strokeAccent} strokeWidth="1.2" />
          </g>
        );
      case 'karate':
        return (
          <g>
            {/* Minimalist architectural dojo gate & balanced triad */}
            <path d="M72 48H168" stroke={strokePrimary} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M82 58H158" stroke={strokeAccent} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M92 48V116M148 48V116" stroke={strokePrimary} strokeWidth="1.6" />
            <circle cx="120" cy="88" r="18" stroke={strokeAccent} strokeWidth="1.3" />
            <path d="M108 88H132M120 76V100" stroke={strokePrimary} strokeWidth="1.2" />
          </g>
        );
      case 'badminton':
        return (
          <g>
            {/* Fine geometric feathered shuttlecock & court lines */}
            <path d="M64 112H176" stroke={subtleStroke} strokeWidth="1" />
            <path d="M120 40C106 40 98 52 98 62L112 94H128L142 62C142 52 134 40 120 40Z" stroke={strokePrimary} strokeWidth="1.4" />
            <path d="M110 94C110 100 114.5 104 120 104C125.5 104 130 100 130 94" stroke={strokeAccent} strokeWidth="1.6" />
            <path d="M120 40V94M106 46L115 94M134 46L125 94" stroke={strokeAccent} strokeWidth="1" />
            <path d="M102 68H138M106 79H134" stroke={strokePrimary} strokeWidth="0.9" strokeOpacity="0.65" />
          </g>
        );
      case 'table-tennis':
        return (
          <g>
            {/* Precision paddle silhouette & parabolic arc */}
            <path d="M58 106Q120 52 182 96" stroke={strokeAccent} strokeWidth="1.1" strokeDasharray="3 3" />
            <circle cx="106" cy="70" r="23" stroke={strokePrimary} strokeWidth="1.5" />
            <path d="M122 86L137 107L130 112L115 91" stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="155" cy="64" r="7" stroke={strokeAccent} strokeWidth="1.5" />
            <path d="M68 112H172" stroke={subtleStroke} strokeWidth="1.2" />
          </g>
        );
      case 'snooker':
        return (
          <g>
            {/* Precision triangular rack & cue geometry */}
            <path d="M120 42L152 98H88L120 42Z" stroke={strokeAccent} strokeWidth="1.2" />
            <circle cx="120" cy="59" r="5" stroke={strokePrimary} strokeWidth="1.3" />
            <circle cx="113" cy="72" r="5" stroke={strokePrimary} strokeWidth="1.3" />
            <circle cx="127" cy="72" r="5" stroke={strokePrimary} strokeWidth="1.3" />
            <circle cx="106" cy="85" r="5" stroke={strokePrimary} strokeWidth="1.3" />
            <circle cx="120" cy="85" r="5" stroke={strokeAccent} strokeWidth="1.3" />
            <circle cx="134" cy="85" r="5" stroke={strokePrimary} strokeWidth="1.3" />
            <path d="M66 112L174 112" stroke={strokePrimary} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        );
      case 'chess':
        return (
          <g>
            {/* Chaturanga / classical chess grid & royal finial */}
            <rect x="86" y="44" width="68" height="68" stroke={strokeAccent} strokeWidth="1.1" />
            <path d="M103 44V112M120 44V112M137 44V112M86 61H154M86 78H154M86 95H154" stroke={subtleStroke} strokeWidth="1" />
            <path d="M120 50L128 64L123 68L126 98H114L117 68L112 64L120 50Z" fill={isWalnut ? '#3B261E' : '#EFE4D4'} stroke={strokePrimary} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M108 104H132" stroke={strokeAccent} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      case 'cricket':
        return (
          <g>
            {/* Classic wickets, bails & oval pitch geometry */}
            <ellipse cx="120" cy="108" rx="48" ry="10" stroke={subtleStroke} strokeWidth="1.1" />
            <path d="M106 48V106M120 48V106M134 48V106" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M104 48H136" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="154" cy="76" r="10" stroke={strokeAccent} strokeWidth="1.4" />
            <path d="M148 68C152 74 156 78 160 84" stroke={strokePrimary} strokeWidth="1" strokeDasharray="2 2" />
          </g>
        );
      case 'skating':
        return (
          <g>
            {/* Kinetic figure-eight glide ribbons & poise arcs */}
            <path d="M62 82C62 56 96 56 120 78C144 100 178 100 178 74C178 48 144 48 120 78C96 108 62 108 62 82Z" stroke={strokePrimary} strokeWidth="1.4" />
            <path d="M74 82C74 64 100 64 120 78C140 92 166 92 166 74" stroke={strokeAccent} strokeWidth="1.1" strokeDasharray="3 3" />
            <circle cx="120" cy="78" r="4" fill={strokeAccent} />
          </g>
        );
      case 'kuchipudi':
        return (
          <g>
            {/* Tarangam brass rimmed plate & sacred lotus mudra arcs */}
            <ellipse cx="120" cy="104" rx="44" ry="11" stroke={strokeAccent} strokeWidth="1.5" />
            <ellipse cx="120" cy="104" rx="33" ry="6.5" stroke={strokePrimary} strokeWidth="1" strokeOpacity="0.7" />
            <path d="M120 40C120 40 135 58 135 72C135 80 128 86 120 86C112 86 105 80 105 72C105 58 120 40 120 40Z" stroke={strokePrimary} strokeWidth="1.4" />
            <path d="M120 86C106 84 94 74 92 60C104 62 114 70 120 86Z" stroke={strokeAccent} strokeWidth="1.2" />
            <path d="M120 86C134 84 146 74 148 60C136 62 126 70 120 86Z" stroke={strokeAccent} strokeWidth="1.2" />
          </g>
        );
      case 'music':
        return (
          <g>
            {/* Classical Veena resonant gourd, bamboo flute & tala concentric ripples */}
            <circle cx="94" cy="90" r="20" stroke={strokePrimary} strokeWidth="1.5" />
            <circle cx="94" cy="90" r="10" stroke={strokeAccent} strokeWidth="1" strokeDasharray="2 2" />
            <path d="M108 76L158 42" stroke={strokePrimary} strokeWidth="2" strokeLinecap="round" />
            <circle cx="162" cy="40" r="5" stroke={strokeAccent} strokeWidth="1.3" />
            <path d="M124 88C136 80 144 96 156 88C164 82 170 86 174 84" stroke={strokeAccent} strokeWidth="1.3" strokeLinecap="round" />
            <path d="M128 99C140 91 148 107 160 99" stroke={subtleStroke} strokeWidth="1.2" strokeLinecap="round" />
          </g>
        );
      case 'vedic-math':
        return (
          <g>
            {/* Sacred geometric Yantra proportion & Vedic sutra grid */}
            <rect x="82" y="40" width="76" height="76" stroke={strokeAccent} strokeWidth="1.1" />
            <polygon points="120,44 154,104 86,104" stroke={strokePrimary} strokeWidth="1.4" fill="none" />
            <polygon points="120,112 154,52 86,52" stroke={strokeAccent} strokeWidth="1.2" fill="none" />
            <circle cx="120" cy="78" r="14" stroke={strokePrimary} strokeWidth="1.1" />
            <circle cx="120" cy="78" r="3" fill={strokeAccent} />
          </g>
        );
      case 'memory':
        return (
          <g>
            {/* Ashtavadhanam 8-petal lotus memory palace diagram */}
            <circle cx="120" cy="78" r="34" stroke={subtleStroke} strokeWidth="1" />
            <circle cx="120" cy="78" r="18" stroke={strokeAccent} strokeWidth="1.2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={deg} transform={`rotate(${deg} 120 78)`}>
                <path
                  d="M120 44C125 54 125 64 120 70C115 64 115 54 120 44Z"
                  stroke={strokePrimary}
                  strokeWidth="1.1"
                  fill="none"
                />
              </g>
            ))}
            <circle cx="120" cy="78" r="4" fill={strokeAccent} />
          </g>
        );
      case 'siddha':
      default:
        return (
          <g>
            {/* Contemplative Bindu & concentric Pranayama circles */}
            <circle cx="120" cy="78" r="38" stroke={subtleStroke} strokeWidth="1" />
            <circle cx="120" cy="78" r="28" stroke={strokeAccent} strokeWidth="1.1" strokeDasharray="2 3" />
            <circle cx="120" cy="78" r="18" stroke={strokePrimary} strokeWidth="1.4" />
            <path d="M120 46V56M120 100V110M88 78H98M142 78H152" stroke={strokeAccent} strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="120" cy="78" r="4.5" fill={strokeAccent} />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${bgClass}`}
      aria-label={`${title} archival emblem`}
    >
      {/* Subtle architectural corner frame */}
      <div
        className={`absolute inset-3 border pointer-events-none transition-colors duration-300 ${
          isWalnut ? 'border-[#B08A55]/30' : 'border-[#795640]/25'
        }`}
      />
      <svg
        viewBox="0 0 240 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[260px] transition-transform duration-500 ease-out group-hover:scale-105"
      >
        {/* Subtle horizontal archival rule lines */}
        <line x1="24" y1="22" x2="216" y2="22" stroke={subtleStroke} strokeWidth="0.75" />
        <line x1="24" y1="134" x2="216" y2="134" stroke={subtleStroke} strokeWidth="0.75" />
        {renderArtwork()}
      </svg>
    </div>
  );
};
