"use client";

import Link from "next/link";
import { useState } from "react";
import { HOME_FAQ_ITEMS } from "@/lib/home-faq";

/**
 * Moonshot's "A few good questions." — rendered directly from HOME_FAQ_ITEMS
 * so visible FAQ copy and homepage FAQPage JSON-LD stay 1:1 synced.
 */
export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 bg-white px-5 py-14 sm:px-[6.5%] sm:py-32">
      <div className="mx-auto grid w-full max-w-[90rem] gap-5 sm:gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="ms-display text-[2rem] text-ms-ink sm:text-[clamp(2.6rem,4.8vw,4.2rem)]">
            A few good
            <br />
            questions.
          </h2>
          <div className="mt-5 flex flex-col gap-2 text-[14px] text-ms-body sm:mt-8 sm:text-[15.5px]">
            <Link
              href="/about/internships"
              className="w-fit font-medium text-ms-ink underline decoration-ms-ink/25 underline-offset-4 transition-colors hover:decoration-ms-ink"
            >
              Read how startup placement works →
            </Link>
            <Link
              href="/internships"
              className="w-fit font-medium text-ms-ink underline decoration-ms-ink/25 underline-offset-4 transition-colors hover:decoration-ms-ink"
            >
              Browse the open internship feed →
            </Link>
          </div>
        </div>
        <div>
          {HOME_FAQ_ITEMS.map((item, index) => {
            const isOpen = open === index;
            const panelId = `home-faq-panel-${index}`;
            const buttonId = `home-faq-button-${index}`;
            return (
              <div key={item.question} className="border-b border-ms-ink/10">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left sm:gap-6 sm:py-6"
                  >
                    <span className="text-[1rem] font-medium tracking-[-0.02em] text-ms-ink sm:text-[clamp(1.2rem,1.7vw,1.5rem)]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ms-mist text-[16px] text-ms-ink transition-transform duration-500 ease-ms sm:h-9 sm:w-9 sm:text-[20px]"
                      style={{ transform: isOpen ? "rotate(45deg)" : undefined }}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="grid transition-[grid-template-rows] duration-500 ease-ms"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[56ch] pb-5 text-[14px] leading-[1.55] text-ms-body sm:pb-7 sm:text-[17px]">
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
}
