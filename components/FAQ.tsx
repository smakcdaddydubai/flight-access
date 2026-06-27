"use client";

import { useState } from "react";
import { faq } from "@/content/site";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow="FAQ" title={faq.title} />

        <div className="mt-14 divide-y divide-charcoal/10 border-y border-charcoal/10">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-serif text-lg text-charcoal sm:text-xl">{item.q}</span>
                  <span
                    className={`relative flex h-7 w-7 flex-none items-center justify-center rounded-full border border-gold/40 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <span className="absolute h-3 w-px bg-current" />
                    <span className="absolute h-px w-3 bg-current" />
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 text-sm leading-relaxed text-charcoal/65">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
