"use client";

import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCROLLER_ITEMS = [
  "High-Performance Web Apps",
  "Autonomous AI Agents",
  "CRM & Lead Pipelines",
  "Intelligent Voice Calling",
  "Workflow Automations",
  "Custom AI Chatbots",
  "Scalable Cloud Systems",
  "Let's Build Together",
];

export default function BlurTextScroller() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".scroller-item");
      if (!items.length) return;

      // Setup ScrollReveal and Focal Blur
      items.forEach((item) => {
        const text = item.querySelector(".scroller-text");
        const arrow = item.querySelector(".scroller-arrow");

        // Hover Interaction
        const onMouseEnter = () => {
          gsap.to(item, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        const onMouseLeave = () => {
          gsap.to(item, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        };

        item.addEventListener("mouseenter", onMouseEnter);
        item.addEventListener("mouseleave", onMouseLeave);

        // Focal Blur Scrub Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.6,
          },
        });

        // 1. Enter to Center Focus
        tl.fromTo(
          text,
          {
            filter: "blur(8px)",
            scale: 0.85,
            opacity: 0.25,
          },
          {
            filter: "blur(0px)",
            scale: 1.1,
            opacity: 1.0,
            duration: 1,
            ease: "power2.out",
          },
          0
        )
          .fromTo(
            arrow,
            {
              opacity: 0,
              x: -30,
              scale: 0.6,
            },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 1,
              ease: "power2.out",
            },
            0
          )
          // 2. Exit Focus
          .to(
            text,
            {
              filter: "blur(8px)",
              scale: 0.85,
              opacity: 0.25,
              duration: 1,
              ease: "power2.out",
            },
            1
          )
          .to(
            arrow,
            {
              opacity: 0,
              x: -20,
              scale: 0.6,
              duration: 1,
              ease: "power2.out",
            },
            1
          );
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative py-20 bg-transparent text-slate-900 dark:text-white font-sans overflow-x-hidden select-none">
      <div ref={containerRef} className="flex flex-col items-center py-20 gap-8 sm:gap-12">
        {SCROLLER_ITEMS.map((itemText, index) => (
          <div
            key={`${itemText}-${index}`}
            className="scroller-item relative flex items-center justify-center cursor-pointer will-change-transform"
          >
            <span className="scroller-arrow absolute right-[calc(100%+16px)] sm:right-[calc(100%+28px)] text-2xl sm:text-4xl md:text-5xl text-brand-coral font-light">
              →
            </span>
            <span className="scroller-text text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-center text-slate-900 dark:text-white">
              {itemText}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}