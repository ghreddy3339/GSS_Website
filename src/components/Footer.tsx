'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { NAV_ITEMS } from '@/data/gssData';
import { GurukulaEmblem } from './Ornament';

interface FooterProps {
  onEnquireClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onEnquireClick }) => {
  const rawPathname = usePathname() || '/';
  const pathname = rawPathname === '/' ? '/' : rawPathname.replace(/\/+$/, '');
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  const handleSocialClick = (platform: string) => {
    setChannelNotice(
      `Official Ekacharya Foundation ${platform} updates will be linked here upon launch.`
    );
  };

  return (
    <footer id="contact" className="bg-[#38251D] text-[#E9DCC8]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#D7C2A5]/20">
          {/* Column 1: Institutional Identity */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 text-[#FFFDF8] group"
            >
              <GurukulaEmblem className="w-11 h-11 text-[#E9DCC8] shrink-0 transition-transform duration-200 group-hover:scale-105" />
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.12em] uppercase text-[#FFFDF8]">
                  Ekacharya Foundation
                </p>
                <p className="text-xs font-sans tracking-[0.18em] uppercase text-[#B08A55] mt-0.5">
                  Gurukula Samskriti Shibir
                </p>
              </div>
            </Link>

            <p className="mt-6 font-serif italic text-2xl text-[#E9DCC8]">
              “Inward Silence. Outward Dexterity.”
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#D7C2A5]/85 font-sans max-w-md">
              Rooted in Bharatiya Samskriti and traditional Gurukula education—nurturing character,
              clarity, physical poise, and cultural grounding in young minds.
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'Instagram', icon: Instagram },
                { label: 'YouTube', icon: Youtube },
                { label: 'Facebook', icon: Facebook },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSocialClick(label)}
                  aria-label={`Ekacharya Foundation ${label}`}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#D7C2A5]/30 text-[#E9DCC8] hover:border-[#B08A55] hover:bg-[#4A3025] hover:text-[#FFFDF8] transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </button>
              ))}
            </div>
            {channelNotice && (
              <p className="mt-3 text-xs text-[#D7C2A5]/90 font-sans" role="status">
                {channelNotice}
              </p>
            )}
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold tracking-wider uppercase text-[#FFFDF8]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.route;
                return (
                  <li key={item.route}>
                    <Link
                      href={item.route}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-sm font-sans transition-colors ${
                        isActive
                          ? 'text-[#FFFDF8] font-bold'
                          : 'text-[#D7C2A5] hover:text-[#FFFDF8]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/admissions#faq"
                  className="text-sm font-sans text-[#D7C2A5] hover:text-[#FFFDF8] transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Information Placeholders */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold tracking-wider uppercase text-[#FFFDF8]">
              Contact &amp; Enquiries
            </h3>

            <ul className="mt-5 space-y-4 text-sm font-sans text-[#D7C2A5]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B08A55] mt-1 shrink-0" aria-hidden="true" />
                <span>
                  Ekacharya Foundation Campus
                  <br />
                  <span className="text-[#D7C2A5]/75 text-xs">
                    Official campus address details to be updated
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B08A55] mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Admissions Office Helpline
                  <br />
                  <span className="text-[#D7C2A5]/75 text-xs">
                    Official contact number to be updated
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#B08A55] mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  Admissions Correspondence
                  <br />
                  <span className="text-[#D7C2A5]/75 text-xs">
                    Official email address to be updated
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-6">
              <button
                type="button"
                onClick={onEnquireClick}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans font-bold tracking-[0.15em] uppercase bg-[#4A3025] text-[#FFFDF8] border border-[#B08A55]/55 rounded-sm hover:bg-[#795640] transition-colors cursor-pointer"
              >
                Open Admissions Enquiry
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#D7C2A5]/75">
          <p>© {new Date().getFullYear()} Ekacharya Foundation. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#B08A55]">
            Gurukula Samskriti Shibir
          </p>
        </div>
      </div>
    </footer>
  );
};
