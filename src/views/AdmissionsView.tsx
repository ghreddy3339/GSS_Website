'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Admissions } from '@/components/Admissions';
import { FAQ } from '@/components/FAQ';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/Ornament';
import { CenteredInvitationIntro } from '@/components/PageIntroductions';
import { useSite } from '@/context/SiteContext';
import { ADMISSION_INFO_ITEMS } from '@/data/gssData';

export const AdmissionsView: React.FC = () => {
  const { prefillMessage, clearPrefillMessage } = useSite();

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <CenteredInvitationIntro
        kicker="Admissions · Gurukula Samskriti Shibir"
        heading="Begin Your Child's Gurukula Journey."
        supportingText="An opportunity to explore, learn, discover and grow through the timeless values of Gurukula education."
        onPrimaryCta={() => scrollToTarget('#admissions')}
        onSecondaryCta={() => scrollToTarget('#admission-guidelines')}
      />

      <section
        id="admission-guidelines"
        className="bg-[#E9DCC8] py-20 sm:py-24 border-b border-[#D7C2A5]"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <MotionReveal>
            <SectionHeading
              kicker="Parent Prospectus"
              title="Admission Information & Guidelines"
              subtitle="Clear, transparent guidance to help families understand eligibility, the registration pathway, and campus ethos."
              align="center"
            />
          </MotionReveal>

          <div className="mt-14 border border-[#D7C2A5] divide-y divide-[#D7C2A5] bg-[#FFFDF8]">
            {ADMISSION_INFO_ITEMS.map((item, idx) => (
              <MotionReveal key={item.number} delay={idx * 0.04}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 px-6 sm:px-10 py-8 sm:py-9 ${
                    idx % 2 === 1 ? 'bg-[#F7F1E7]' : 'bg-[#FFFDF8]'
                  }`}
                >
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="font-serif text-3xl text-[#B08A55] tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#38251D]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#795640] font-sans">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 lg:border-l lg:border-[#D7C2A5] lg:pl-10 flex flex-col justify-center">
                    <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#4A3025]/90 font-sans">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-[#B08A55] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => scrollToTarget('#admissions')}
              className="inline-flex items-center gap-2.5 px-8 py-4 text-xs font-sans font-bold tracking-[0.16em] uppercase bg-[#4A3025] text-[#FFFDF8] rounded-sm hover:bg-[#38251D] transition-colors cursor-pointer"
            >
              <span>Proceed to Registration Enquiry</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <Admissions prefillMessage={prefillMessage} onClearPrefill={clearPrefillMessage} />

      <FAQ />
    </>
  );
};
