"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ServicesSection from "../components/ServiceLists";
import VideoHero from "../components/Video-Hero";
import BlurTextScroller from "../components/Arrow-Scrollbase";
import LandingPage from "../components/Landing_Page";
import { SectionShowcase } from "../components/Ai-Agents-ready-use";
import FaqSection from "../components/FaqSection";
import TestimonialsSection from "../components/TestimonialsSection";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Home | AICY – AI & Web Solutions",
    description:
      "Discover AICY, leading agency building the future of Web and AI with custom automated agents and robust web solutions.",
    publisher: {
      "@type": "Organization",
      name: "AICY",
    },
  };

  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const cardsRef = useRef([]);
  const parallaxBgRef = useRef(null);

  useEffect(() => {
    // Ensure fonts are loaded before calculating ScrollTrigger heights (Prevents layout thrashing)
    document.fonts.ready.then(() => {
      // Check for reduced motion
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Hero Entrance
      gsap.fromTo(
        heroRef.current.children,
        { y: prefersReducedMotion ? 0 : 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: prefersReducedMotion ? 0 : 1,
          stagger: prefersReducedMotion ? 0 : 0.2,
          ease: "power4.out",
          delay: 0.2,
        },
      );

      // Services Intersection Observer
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            gsap.fromTo(
              cardsRef.current,
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
              },
            );
            observer.disconnect();
          }
        },
        { threshold: 0.1 },
      );

      if (servicesRef.current) {
        observer.observe(servicesRef.current);
      }

      // Advanced Parallax Background
      if (parallaxBgRef.current) {
        gsap.to(parallaxBgRef.current, {
          y: "200px",
          ease: "none",
          scrollTrigger: {
            trigger: parallaxBgRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Refresh ScrollTrigger after font loaded and DOM is painted
      ScrollTrigger.refresh();
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative overflow-hidden pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    
      {/* Background Gradient Blob with Parallax here */}
      <div
        ref={parallaxBgRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-200 bg-linear-to-tr from-brand-blue/20 to-brand-purple/20 blur-[120px] rounded-full pointer-events-none -z-10 will-change-transform"
      />
      {/* Hero Section */}
<LandingPage />

      <section
        ref={heroRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-32"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
          Building the{" "}
          {/* below is here section */}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-blue to-brand-purple">
            Future
          </span>
          <br />
          of Web & AI
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10">
          Digital Excellence for Visionaries. We craft cutting-edge websites and
          intelligent AI solutions.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/contact-form"
              className="px-8 py-4 bg-brand-coral text-white font-semibold rounded-full hover:opacity-90 transition flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services-list"
              className="px-8 py-4 bg-transparent border border-black/20 dark:border-white/20 text-black dark:text-white font-semibold rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition"
            >
              View Services
            </Link>
        </div>
      </section>

      {/* Video Hero  */}
      <VideoHero />

{/* Ai Agent ready to use  */}
<SectionShowcase />


      {/* Services Grid */}
      <ServicesSection />

      {/* Arrow Scroll base */}
      <BlurTextScroller />

      {/* FAQ — Figma design */}
      <FaqSection />

      {/* Testimonials — Figma design */}
      <TestimonialsSection />
    </div>
  );
}
