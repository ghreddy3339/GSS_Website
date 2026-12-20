'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/gssData';
import { GurukulaEmblem } from './Ornament';

interface NavbarProps {
  onEnquireClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const rawPathname = usePathname() || '/';
  const pathname = rawPathname === '/' ? '/' : rawPathname.replace(/\/+$/, '');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleMobileEnquire = () => {
    setMobileOpen(false);
    onEnquireClick();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F7F1E7]/96 backdrop-blur-md border-[#D7C2A5] shadow-[0_2px_16px_rgba(56,37,29,0.06)]'
          : 'bg-[#F7F1E7] border-[#D7C2A5]/75'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[76px] max-w-[1380px] items-center justify-between gap-6 xl:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Emblem + Single-line Institution Name */}
        <Link
          href="/"
          className="flex items-center gap-3 text-[#38251D] whitespace-nowrap shrink-0 group"
          aria-label="Ekacharya Foundation — Gurukula Samskriti Shibir Home"
        >
          <GurukulaEmblem className="w-8 h-8 lg:w-9 lg:h-9 text-[#4A3025] transition-transform duration-200 group-hover:scale-105 shrink-0" />
          <span className="font-serif text-[1.05rem] sm:text-lg lg:text-[1.2rem] font-semibold tracking-[0.14em] text-[#38251D] whitespace-nowrap">
            EKACHARYA FOUNDATION
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Typography Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.route;
            return (
              <Link
                key={item.route}
                href={item.route}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[13px] 2xl:text-sm font-sans tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#B08A55] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#38251D] font-bold after:w-full'
                    : 'text-[#4A3025] font-normal hover:text-[#38251D] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA Button + Mobile/Tablet Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onEnquireClick}
            className="hidden xl:inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans font-bold tracking-[0.14em] uppercase bg-[#4A3025] text-[#FFFDF8] border border-[#4A3025] rounded-sm hover:bg-[#38251D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ENQUIRE NOW
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#38251D] border border-[#D7C2A5] rounded-sm hover:bg-[#E9DCC8]/60 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F7F1E7] border-t border-[#D7C2A5]/80 px-5 py-6 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#D7C2A5]/50">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.route;
              return (
                <Link
                  key={item.route}
                  href={item.route}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 text-base font-serif tracking-wide transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-[#38251D] font-bold'
                      : 'text-[#4A3025] font-medium hover:text-[#795640]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-[11px] font-sans uppercase tracking-[0.16em] text-[#B08A55]">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="pt-5">
            <button
              type="button"
              onClick={handleMobileEnquire}
              className="w-full py-3.5 px-6 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
            >
              ENQUIRE NOW
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
