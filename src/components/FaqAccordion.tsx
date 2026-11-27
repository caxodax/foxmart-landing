"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/modules";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[#7732f5]/15 bg-white shadow-sm transition hover:border-[#7732f5]/35"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <div>
                <span className="inline-block rounded-full bg-[#f5f2ff] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#7732f5]">
                  {faq.category}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#282832]">
                  {faq.question}
                </h3>
              </div>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                  isOpen
                    ? "bg-gradient-foxbyte text-white rotate-180"
                    : "bg-[#f5f2ff] text-[#444656]"
                }`}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#616379]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
