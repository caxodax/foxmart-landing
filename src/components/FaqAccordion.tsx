"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/modules";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-xl border px-5 py-4 transition-colors duration-200 ${
              isOpen
                ? "border-[#f26419]/45 bg-[#f2eae0]/55 dark:border-[#f26419]/50 dark:bg-white/[0.04]"
                : "border-stone-200 bg-white hover:border-stone-300 dark:border-white/10 dark:bg-[#0d0d0e]/50 dark:hover:border-white/20"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 text-left"
            >
              <h3 className="text-base font-bold text-stone-900 dark:text-white">
                {faq.question}
              </h3>
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                  isOpen
                    ? "rotate-180 bg-[#f26419] text-white"
                    : "bg-stone-100 text-stone-600 dark:bg-white/10 dark:text-stone-300"
                }`}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pr-6 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
