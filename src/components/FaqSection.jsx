"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { inter, plusJakartaSans } from "../lib/fonts";

const FAQ_ITEMS = [
  {
    question: "What services does AAICY provide?",
    answer: [
      "AAICY builds production-ready AI voice agents, custom websites, workflow automations, and platform integrations — from prototype to enterprise deployment.",
      "Each engagement is tailored to your stack, whether you need inbound calling bots, Next.js products, or multi-channel social automation.",
    ],
  },
  {
    question: "Do you offer a free consultation?",
    answer: [
      "Yes. We start with a discovery call to understand your goals, existing tools, and timeline before proposing a scoped plan.",
      "There is no obligation — you receive a clear recommendation on what to build, what it costs, and how long it takes.",
    ],
  },
  {
    question: "Can I change my plan after subscribing?",
    answer: [
      "Absolutely. You can upgrade, downgrade, or adjust scope as your needs evolve. Changes take effect on your next billing cycle unless otherwise agreed.",
      "Our team helps migrate features and integrations smoothly so there is no downtime during transitions.",
    ],
  },
  {
    question: "What platforms do you integrate with?",
    answer: [
      "We connect Gmail, WhatsApp, Instagram, Facebook, Notion, Monday.com, Google Sheets, Shopify, CRMs, and dozens more into unified workflows.",
      "New integrations can be added on request — our automation layer is built to plug into the tools your business already runs on.",
    ],
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="relative border-b border-neutral-200 py-5 dark:border-neutral-800">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span
          className={`${inter.className} text-[16.7px] leading-[1.72] tracking-[0.36px] text-neutral-900 dark:text-white`}
        >
          {item.question}
        </span>
        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
          <Plus
            className={`size-[18px] text-neutral-700 transition-transform duration-300 dark:text-neutral-300 ${
              isOpen ? "rotate-45" : "rotate-0"
            }`}
            strokeWidth={1.75}
          />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`${inter.className} space-y-7 text-[14.5px] leading-[1.99] tracking-[0.48px] text-neutral-500 dark:text-neutral-400`}
          >
            {item.answer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="bg-white px-4 pb-24 pt-20 dark:bg-neutral-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-[800px] flex-col items-center gap-5 rounded-[15px] bg-neutral-50 px-6 py-16 dark:bg-neutral-900 sm:px-12 sm:py-20 lg:px-20">
        <div className="max-w-[600px] text-center">
          <h2
            className={`${plusJakartaSans.className} text-[36px] font-semibold leading-[1.4] tracking-[-1.44px] text-neutral-900 dark:text-white`}
          >
            Frequently asked questions
          </h2>
        </div>

        <p
          className={`${inter.className} max-w-[650px] text-center text-[16.3px] leading-[1.77] tracking-[0.36px] text-neutral-500 dark:text-neutral-400`}
        >
          Your most important questions before committing — answered here.
        </p>

        <div className="w-full max-w-[640px] pt-1">
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? -1 : index))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
