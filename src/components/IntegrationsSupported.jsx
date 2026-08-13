"use client";

import { memo, useCallback, useRef } from "react";
import { inter, plusJakartaSans } from "../lib/fonts";

const HOVER_RATE = 0.88;

const FEATURES = [
  "40+ Platforms",
  "Real-time Sync",
  "One-click Connect",
  "Secure OAuth",
  "Auto Workflows",
  "Multi-channel",
];

const ROW_1 = [
  { name: "Facebook Pages", src: "/integrations/facebook.svg" },
  { name: "Instagram", src: "/integrations/instagram.svg" },
  { name: "X", src: "/integrations/x.svg" },
  { name: "LinkedIn", src: "/integrations/linkedin.svg" },
  { name: "Tiktok", src: "/integrations/tiktok.svg" },
  { name: "Threads", src: "/integrations/threads.svg" },
  { name: "Pinterest", src: "/integrations/pinterest.svg" },
  { name: "YouTube", src: "/integrations/youtube.svg" },
  { name: "Google", src: "/integrations/google.svg" },
  { name: "Discord", src: "/integrations/discord.svg" },
  { name: "Giphy", src: "/integrations/giphy.svg" },
];

const ROW_2 = [
  { name: "Canva", src: "/integrations/canva.svg" },
  { name: "Adobe Express", src: "/integrations/adobe.svg" },
  { name: "Unsplash", src: "/integrations/unsplash.svg" },
  { name: "Pexels", src: "/integrations/pexels.svg" },
  { name: "Pixabay", src: "/integrations/pixabay.svg" },
  { name: "Vercel", src: "/integrations/vercel.svg" },
  { name: "Giphy", src: "/integrations/giphy.svg" },
  { name: "Canva", src: "/integrations/canva.svg" },
  { name: "Unsplash", src: "/integrations/unsplash.svg" },
];

const ROW_3 = [
  { name: "Shopify", src: "/integrations/shopify.svg" },
  { name: "WooCommerce", src: "/integrations/woocommerce.svg" },
  { name: "Google Drive", src: "/integrations/google-drive.svg" },
  { name: "Dropbox", src: "/integrations/dropbox.svg" },
  { name: "Box", src: "/integrations/box.svg" },
  { name: "OneDrive", src: "/integrations/onedrive.svg" },
  { name: "Notion", src: "/integrations/cube.svg" },
  { name: "Google Drive", src: "/integrations/google-drive.svg" },
  { name: "Shopify", src: "/integrations/shopify.svg" },
];

function setTrackSpeed(track, rate) {
  if (!track) return;
  track.getAnimations().forEach((animation) => {
    animation.playbackRate = rate;
  });
}

const MarqueeRow = memo(function MarqueeRow({
  icons,
  direction = "rtl",
  duration = 22,
}) {
  const trackRef = useRef(null);
  const track = [...icons, ...icons];
  const directionClass =
    direction === "ltr" ? "integrations-marquee-ltr" : "integrations-marquee-rtl";

  const handleEnter = () => setTrackSpeed(trackRef.current, HOVER_RATE);
  const handleLeave = () => setTrackSpeed(trackRef.current, 1);

  return (
    <div
      className="integrations-marquee-row relative h-20 w-full"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={trackRef}
          className={`integrations-marquee-track ${directionClass} flex w-max items-center gap-10 py-2.5`}
          style={{ animationDuration: `${duration}s` }}
        >
          {track.map((icon, index) => (
            <div
              key={`${icon.name}-${index}`}
              data-integration-label={icon.name}
              className="integration-icon shrink-0"
            >
              <div className="flex size-[60px] items-center justify-center overflow-hidden rounded-full bg-white p-3 shadow-[0_1px_5px_rgba(0,0,0,0.12)] ring-2 ring-white dark:shadow-[0_1px_5px_rgba(0,0,0,0.25)]">
                <img
                  src={icon.src}
                  alt={icon.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="size-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="integrations-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24 md:w-32" />
        <div className="integrations-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24 md:w-32" />
      </div>
    </div>
  );
});

export default function IntegrationsSupported() {
  const marqueeRef = useRef(null);
  const cursorRef = useRef(null);
  const tooltipRef = useRef(null);
  const tooltipLabelRef = useRef(null);
  const activeLabelRef = useRef(null);

  const positionOverlay = useCallback((x, y) => {
    const cursor = cursorRef.current;
    const tooltip = tooltipRef.current;
    if (cursor) {
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    if (tooltip) {
      tooltip.style.transform = `translate3d(calc(${x}px - 50%), ${y + 30}px, 0)`;
    }
  }, []);

  const showCursor = useCallback(() => {
    cursorRef.current?.classList.add("is-visible");
    marqueeRef.current?.classList.add("is-active");
  }, []);

  const hideCursor = useCallback(() => {
    cursorRef.current?.classList.remove("is-visible");
    tooltipRef.current?.classList.remove("is-visible");
    marqueeRef.current?.classList.remove("is-active");
    activeLabelRef.current = null;
  }, []);

  const showTooltip = useCallback((label) => {
    if (!label || activeLabelRef.current === label) return;
    activeLabelRef.current = label;
    const tooltip = tooltipRef.current;
    const labelEl = tooltipLabelRef.current;
    if (tooltip && labelEl) {
      labelEl.textContent = label;
      tooltip.classList.add("is-visible");
    }
  }, []);

  const hideTooltip = useCallback(() => {
    activeLabelRef.current = null;
    tooltipRef.current?.classList.remove("is-visible");
  }, []);

  const handleMarqueeEnter = useCallback(
    (event) => {
      showCursor();
      positionOverlay(event.clientX, event.clientY);
    },
    [positionOverlay, showCursor]
  );

  const handleMarqueeLeave = useCallback(() => {
    hideCursor();
  }, [hideCursor]);

  const handleMarqueeMove = useCallback(
    (event) => {
      positionOverlay(event.clientX, event.clientY);
    },
    [positionOverlay]
  );

  const handleMarqueeOver = useCallback(
    (event) => {
      const icon = event.target.closest("[data-integration-label]");
      if (icon) {
        showTooltip(icon.getAttribute("data-integration-label"));
      }
    },
    [showTooltip]
  );

  const handleMarqueeOut = useCallback(
    (event) => {
      const from = event.target.closest("[data-integration-label]");
      const to = event.relatedTarget?.closest?.("[data-integration-label]");
      if (from && from !== to) {
        hideTooltip();
      }
    },
    [hideTooltip]
  );

  return (
    <section
      id="integrations-supported"
      className="relative left-1/2 w-screen -translate-x-1/2 bg-neutral-50 py-20 dark:bg-black sm:py-24"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes integrations-marquee-rtl {
              from { transform: translate3d(0, 0, 0); }
              to { transform: translate3d(-50%, 0, 0); }
            }
            @keyframes integrations-marquee-ltr {
              from { transform: translate3d(-50%, 0, 0); }
              to { transform: translate3d(0, 0, 0); }
            }
            .integrations-marquee-track {
              animation-timing-function: linear;
              animation-iteration-count: infinite;
              will-change: transform;
              backface-visibility: hidden;
            }
            .integrations-marquee-rtl { animation-name: integrations-marquee-rtl; }
            .integrations-marquee-ltr { animation-name: integrations-marquee-ltr; }
            .integrations-marquee-area.is-active { cursor: none; }
            .integrations-fade-left {
              background: linear-gradient(to right, var(--integrations-fade) 0%, transparent 100%);
            }
            .integrations-fade-right {
              background: linear-gradient(to left, var(--integrations-fade) 0%, transparent 100%);
            }
            #integrations-supported {
              --integrations-fade: #fafafa;
            }
            .dark #integrations-supported {
              --integrations-fade: #000000;
            }
            .integrations-cursor,
            .integrations-tooltip {
              position: fixed;
              top: 0;
              left: 0;
              pointer-events: none;
              z-index: 100;
              opacity: 0;
              visibility: hidden;
              transition: opacity 0.12s ease, visibility 0.12s ease;
              will-change: transform;
            }
            .integrations-cursor.is-visible,
            .integrations-tooltip.is-visible {
              opacity: 1;
              visibility: visible;
            }
            .integrations-cursor {
              margin-left: -2px;
              margin-top: -2px;
              filter: drop-shadow(0 1px 1px rgba(0,0,0,0.35));
            }
            .integrations-tooltip { z-index: 101; }
          `,
        }}
      />

      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[34px] px-4 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-[760px] flex-col items-center gap-[15px] pb-2 sm:pb-4">
          <div
            className={`${inter.className} inline-flex items-center justify-center rounded-[6px] border border-neutral-300 bg-white px-2.5 py-[5px] text-[11.8px] font-normal tracking-[0.48px] text-neutral-900 dark:border-white/20 dark:bg-black dark:text-white`}
          >
            Integrations
          </div>

          <h2
            className={`${plusJakartaSans.className} text-center text-4xl font-semibold tracking-[-0.04em] text-neutral-900 dark:text-white sm:text-[48px] sm:leading-[1.35] sm:tracking-[-1.92px]`}
          >
            Integrations supported.
          </h2>

          <p
            className={`${inter.className} max-w-[620px] text-center text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base`}
          >
            From social media platforms to ecommerce and design software, our
            integrations make it easy to keep everything connected.
          </p>

          <ul className="mt-2 flex flex-wrap items-center justify-center gap-2">
            {FEATURES.map((feature) => (
              <li
                key={feature}
                className={`${inter.className} rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-medium tracking-wide text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 sm:text-xs`}
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={marqueeRef}
          className="integrations-marquee-area relative w-full max-w-[1000px] space-y-0"
          onMouseEnter={handleMarqueeEnter}
          onMouseLeave={handleMarqueeLeave}
          onMouseMove={handleMarqueeMove}
          onMouseOver={handleMarqueeOver}
          onMouseOut={handleMarqueeOut}
        >
          <MarqueeRow icons={ROW_1} direction="rtl" duration={20} />
          <MarqueeRow icons={ROW_2} direction="ltr" duration={16} />
          <MarqueeRow icons={ROW_3} direction="rtl" duration={20} />
        </div>
      </div>

      <div ref={cursorRef} className="integrations-cursor" aria-hidden>
        <svg
          width="18"
          height="23"
          viewBox="0 0 18 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden dark:block"
        >
          <path
            d="M1 1V18.8C1 19.45 1.72 19.78 2.22 19.35L6.6 15.55L9.05 21.65C9.32 22.42 10.38 22.42 10.65 21.65L13.1 15.55L17.48 19.35C17.98 19.78 18.7 19.45 18.7 18.8V1C18.7 0.45 18.25 0 17.7 0H2C1.45 0 1 0.45 1 1Z"
            fill="white"
            stroke="black"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          width="18"
          height="23"
          viewBox="0 0 18 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="dark:hidden"
        >
          <path
            d="M1 1V18.8C1 19.45 1.72 19.78 2.22 19.35L6.6 15.55L9.05 21.65C9.32 22.42 10.38 22.42 10.65 21.65L13.1 15.55L17.48 19.35C17.98 19.78 18.7 19.45 18.7 18.8V1C18.7 0.45 18.25 0 17.7 0H2C1.45 0 1 0.45 1 1Z"
            fill="black"
            stroke="white"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div ref={tooltipRef} className="integrations-tooltip">
        <span
          ref={tooltipLabelRef}
          className="block whitespace-nowrap rounded-md bg-neutral-900 px-3 py-1.5 text-[12px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] dark:bg-[#171717] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
        />
      </div>
    </section>
  );
}
