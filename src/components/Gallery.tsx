'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { ResilientImage, SectionHeading } from './Ornament';

export interface LightboxPhoto {
  image: string;
  title: string;
  caption: string;
  alt: string;
  category?: string;
}

interface LightboxModalProps {
  photos: LightboxPhoto[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, hasMultiple, onClose, onNavigate, photos.length]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F140E]/92 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Lightbox Bar */}
        <div className="w-full flex items-center justify-between text-[#E9DCC8] pb-3.5 mb-2 border-b border-[#D7C2A5]/25">
          <div className="flex items-center gap-3 text-xs font-sans tracking-[0.18em] uppercase">
            {photo.category && <span className="text-[#B08A55] font-bold">{photo.category}</span>}
            {hasMultiple && (
              <>
                {photo.category && <span aria-hidden="true">·</span>}
                <span className="tabular-nums text-[#D7C2A5]">
                  {currentIndex + 1} / {photos.length}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="inline-flex items-center justify-center w-10 h-10 text-[#E9DCC8] hover:text-[#FFFDF8] border border-[#D7C2A5]/35 rounded-sm hover:bg-[#FFFDF8]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Image Frame */}
        <div className="relative w-full flex items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 mr-4 shrink-0 bg-[#38251D]/85 text-[#FFFDF8] border border-[#D7C2A5]/40 rounded-sm hover:bg-[#4A3025] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <figure className="w-full max-w-4xl bg-[#38251D] p-2.5 sm:p-3.5 border border-[#D7C2A5]/30">
            <div className="max-h-[68vh] overflow-hidden flex items-center justify-center bg-[#2A1B14]">
              <ResilientImage
                src={photo.image}
                alt={photo.alt}
                fallbackTitle={photo.title}
                className="w-full max-h-[68vh] object-contain"
              />
            </div>
            <figcaption className="pt-4 pb-1 px-2 text-center sm:text-left">
              <p className="font-serif text-xl sm:text-2xl text-[#FFFDF8] font-medium">
                {photo.title}
              </p>
              <p className="mt-1 text-sm text-[#E9DCC8]/85 font-sans leading-relaxed">
                {photo.caption}
              </p>
            </figcaption>
          </figure>

          {hasMultiple && (
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 ml-4 shrink-0 bg-[#38251D]/85 text-[#FFFDF8] border border-[#D7C2A5]/40 rounded-sm hover:bg-[#4A3025] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Mobile Prev/Next Controls */}
        {hasMultiple && (
          <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
              className="px-4 py-2.5 text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#FFFDF8] border border-[#D7C2A5]/40 rounded-sm cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => onNavigate((currentIndex + 1) % photos.length)}
              className="px-4 py-2.5 text-xs font-sans font-bold tracking-[0.14em] uppercase text-[#FFFDF8] border border-[#D7C2A5]/40 rounded-sm cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface GalleryProps {
  onOpenLightbox: (photos: LightboxPhoto[], startIndex: number) => void;
  showHeading?: boolean;
  exhibitionSurface?: boolean;
}

export const Gallery: React.FC<GalleryProps> = ({
  onOpenLightbox,
  showHeading = true,
  exhibitionSurface = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');

  const filteredItems: GalleryItem[] =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handleItemClick = (index: number) => {
    const lightboxList: LightboxPhoto[] = filteredItems.map((item) => ({
      image: item.image,
      title: item.title,
      caption: item.caption,
      alt: item.alt,
      category: item.category,
    }));
    onOpenLightbox(lightboxList, index);
  };

  return (
    <section
      id="gallery"
      className={`${
        exhibitionSurface ? 'bg-[#F7F1E7] paper-grain pt-4 pb-20 sm:pb-24 lg:pb-28' : 'bg-[#FFFDF8] py-20 sm:py-24 lg:py-28'
      } border-b border-[#D7C2A5]/70`}
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {showHeading && (
          <MotionReveal>
            <SectionHeading
              kicker="Archival Visuals"
              title="Glimpses of Gurukula Life"
              subtitle="Moments of quiet concentration, physical grace, classical artistry, and fellowship across the Gurukulam."
              align="center"
            />
          </MotionReveal>
        )}

        {/* Functional Gallery Filter */}
        <div
          role="tablist"
          aria-label="Filter gallery photographs"
          className={`${showHeading ? 'mt-10' : 'mt-2'} flex flex-wrap items-center justify-center gap-2 border-y border-[#D7C2A5] py-4`}
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-sans font-bold tracking-[0.1em] uppercase rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#4A3025] text-[#FFFDF8]'
                    : 'bg-transparent text-[#4A3025] hover:bg-[#E9DCC8]/65'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Premium Masonry-Style Gallery */}
        <div className="mt-11 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => handleItemClick(idx)}
                className={`group relative block w-full text-left ${
                  exhibitionSurface ? 'bg-[#FFFDF8]' : 'bg-[#F7F1E7]'
                } p-3 border border-[#D7C2A5] rounded-sm transition-all duration-200 hover:border-[#B08A55] hover:shadow-[0_14px_30px_rgba(56,37,29,0.09)] cursor-pointer`}
              >
                <div className={`relative w-full ${item.aspectClass} overflow-hidden bg-[#E9DCC8]`}>
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle hover affordance */}
                  <div className="absolute inset-0 bg-[#38251D]/0 group-hover:bg-[#38251D]/28 transition-colors duration-200 flex items-end justify-end p-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFFDF8]/92 text-[#38251D] rounded-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="pt-3.5 pb-1 px-1">
                  <p className="text-[11px] font-sans font-bold tracking-[0.16em] uppercase text-[#795640]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#38251D] group-hover:text-[#795640] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A3025]/80 font-sans">
                    {item.caption}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
