"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/modules";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="grid items-start gap-x-10 divide-y divide-stone-200 md:grid-cols-2 md:divide-y-0 dark:divide-white/10">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="border-stone-200 py-5 md:border-b dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 text-left"
            >
              <h3 className="text-base font-semibold text-stone-900 dark:text-white">
                {faq.question}
              </h3>
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-stone-500 transition dark:text-stone-400 ${
                  isOpen ? "rotate-180 text-[#ea580c] dark:text-[#fb923c]" : ""
                }`}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            {isOpen && (
              <p className="mt-2.5 pr-8 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
