'use client';

import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/gssData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './Ornament';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#F7F1E7] paper-grain py-20 sm:py-24 lg:py-28 border-b border-[#D7C2A5]"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <MotionReveal>
          <SectionHeading
            kicker="Parent Guidance"
            title="Frequently Asked Questions"
            subtitle="Answers to common questions from parents exploring Gurukula Samskriti Shibir for their child."
            align="center"
          />
        </MotionReveal>

        <div className="mt-12 border-t border-[#D7C2A5] divide-y divide-[#D7C2A5]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="bg-transparent">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-serif text-lg text-[#B08A55] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#38251D] group-hover:text-[#795640] transition-colors">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-sm border transition-colors duration-150 ${
                        isOpen
                          ? 'bg-[#4A3025] text-[#FFFDF8] border-[#4A3025]'
                          : 'bg-[#FFFDF8] text-[#4A3025] border-[#D7C2A5] group-hover:border-[#B08A55]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pl-9 sm:pl-10 pr-4 text-[15px] sm:text-base leading-[1.82] text-[#4A3025]/90 font-sans max-w-[66ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
