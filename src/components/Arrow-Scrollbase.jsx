"use client";

import React, { useLayoutEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SCROLLER_ITEMS = [
  "Websites",
  "AI Agents",
  "CRM",
  "Automation",
  "Voice Calling Agent",
  "Social Media Automation",
  "Chatbots",
  "Lead Generation",
  "GSheets, Insta, WA",
  "Business Automation",
  "Let's get started",
];

const SCROLLER_THEME = {
  light: {
    muted: "rgba(0, 0, 0, 0.35)",
    active: "#000000",
    footer: "#52525b",
    brand: "#4f46e5",
  },
  dark: {
    muted: "rgba(255, 255, 255, 0.35)",
    active: "#ffffff",
    footer: "#a1a1aa",
    brand: "#818cf8",
  },
};

function getScrollerTheme(themeMode) {
  return themeMode === "dark" ? SCROLLER_THEME.dark : SCROLLER_THEME.light;
}

export default function BlurTextScroller() {
  const containerRef = useRef(null);
  const { theme, resolvedTheme } = useTheme();
  const currentTheme = resolvedTheme || theme || "dark";
  const colors = getScrollerTheme(currentTheme);

  if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".scroller-item");
      if (!items.length) return;

      gsap.from(items, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      });

      items.forEach((item) => {
        const text = item.querySelector(".scroller-text");
        const arrow = item.querySelector(".scroller-arrow");

        const onMouseEnter = () => {
          gsap.to(item, {
            scale: 1.05,
            opacity: 1,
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

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 0.5,
          },
        });

        tl.fromTo(
          text,
          {
            filter: "blur(6px)",
            scale: 0.82,
            color: colors.muted,
            opacity: 0.35,
          },
          {
            filter: "blur(0px)",
            scale: 1.15,
            color: colors.active,
            opacity: 1.0,
            duration: 1,
            ease: "power2.out",
          },
          0,
        )
          .fromTo(
            arrow,
            {
              opacity: 0.25,
              x: -15,
              scale: 0.8,
              color: colors.muted,
            },
            {
              opacity: 1.0,
              x: 0,
              scale: 1.15,
              color: colors.active,
              duration: 1,
              ease: "power2.out",
            },
            0,
          )
          .to(
            text,
            {
              filter: "blur(6px)",
              scale: 0.82,
              color: colors.muted,
              opacity: 0.35,
              duration: 1,
              ease: "power2.out",
            },
            1,
          )
          .to(
            arrow,
            {
              opacity: 0.25,
              x: -15,
              scale: 0.8,
              color: colors.muted,
              duration: 1,
              ease: "power2.out",
            },
            1,
          );
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [currentTheme, colors.active, colors.muted]);

  return (
    <div className="relative min-h-screen bg-white text-black dark:bg-black dark:text-white font-sans overflow-x-hidden select-none transition-colors duration-300">
      <style jsx global>{`
        .scroller-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 45vh 0;
          gap: 1.5rem;
        }

        .scroller-item {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          will-change: transform, filter, opacity;
          transform: translateZ(0);
        }

        .scroller-arrow {
          position: absolute;
          right: calc(100% + 28px);
          font-size: clamp(2.5rem, 5vw, 5rem);
          font-weight: 400;
          line-height: 1;
          color: ${colors.muted};
          opacity: 0.35;
        }

        .scroller-text {
          font-size: clamp(3.5rem, 7.5vw, 7.5rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.03em;
          text-transform: capitalize;
          color: ${colors.muted};
          filter: blur(6px);
          opacity: 0.35;
          transform: scale(0.82);
        }

        .scroller-footer {
          position: fixed;
          bottom: 30px;
          left: 40px;
          right: 40px;
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: ${colors.footer};
          pointer-events: none;
          z-index: 100;
        }

        .scroller-footer .brand {
          color: ${colors.brand};
        }
      `}</style>

      <main ref={containerRef} className="scroller-wrapper">
        {SCROLLER_ITEMS.map((itemText, index) => (
          <div key={`${itemText}-${index}`} className="scroller-item">
            <span className="scroller-arrow">→</span>
            <span className="scroller-text">{itemText}</span>
          </div>
        ))}
      </main>
    </div>
  );
}
