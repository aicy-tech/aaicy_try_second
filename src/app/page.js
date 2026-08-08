"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Palette,
  BrainCircuit,
  Bot,
  Code,
  Users,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Divider from "../components/Divider";
import MagneticButton from "../components/MagneticButton";
import ServicesSection from "../components/ServiceLists";
import TechStackTicker from "../components/TechStackTicker";
import VideoHero from "../components/Video-Hero";
import BlurTextScroller from "../components/Arrow-Scrollbase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Home | AAICY – AI & Web Solutions",
    description:
      "Discover AAICY, leading agency building the future of Web and AI with custom automated agents and robust web solutions.",
    publisher: {
      "@type": "Organization",
      name: "AAICY",
    },
  };

  const heroRef = useRef(null);
  const stackRef = useRef(null);
  const parallaxBgRef = useRef(null);

  useEffect(() => {
    // Ensure fonts are loaded before calculating ScrollTrigger heights
    document.fonts.ready.then(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Hero Entrance
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.children,
          { y: prefersReducedMotion ? 0 : 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: prefersReducedMotion ? 0 : 1,
            stagger: prefersReducedMotion ? 0 : 0.15,
            ease: "power4.out",
            delay: 0.1,
          }
        );
      }

      // Advanced Parallax Background
      if (parallaxBgRef.current) {
        gsap.to(parallaxBgRef.current, {
          y: "150px",
          ease: "none",
          scrollTrigger: {
            trigger: parallaxBgRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Stack Section Entrance Animation
      const stackElements = stackRef.current?.children;
      if (stackElements) {
        gsap.fromTo(
          Array.from(stackElements),
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stackRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      ScrollTrigger.refresh();
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative overflow-hidden pt-24 pb-16 bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Background Gradient Blob with Parallax */}
      <div
        ref={parallaxBgRef}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] bg-gradient-to-tr from-brand-coral/20 via-brand-blue/15 to-brand-purple/20 blur-[130px] rounded-full pointer-events-none -z-10 will-change-transform"
      />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-28"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 text-xs font-semibold tracking-wide uppercase mb-6 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-brand-coral animate-pulse" />
          Next-Gen AI & Web Engineering Studio
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-slate-950 dark:text-white">
          Building the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-orange-500 to-brand-purple">
            Future
          </span>
          <br />
          of Web & AI
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          We engineer high-performance web applications and autonomous AI agents
          that automate operations and scale modern businesses.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <MagneticButton>
            <Link
              href="/contact-form"
              className="px-8 py-4 bg-brand-coral text-white font-semibold rounded-full hover:opacity-95 transition flex items-center gap-2 shadow-[0_0_25px_rgba(249,115,22,0.35)] hover:scale-102 duration-300 text-base"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/services-list"
              className="px-8 py-4 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/15 text-slate-900 dark:text-white font-semibold rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition text-base"
            >
              View Services
            </Link>
          </MagneticButton>
        </div>
      </section>

      {/* Video Hero  */}
      <VideoHero />

      {/* Services Grid */}
      <ServicesSection />

      {/* TechStackTicker */}
      <TechStackTicker />

      {/* Advanced Stack Section with Dividers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 mb-16 relative">
        <div
          ref={stackRef}
          className="flex flex-col md:flex-row items-stretch justify-center text-center gap-6"
        >
          {/* Feature 1 */}
          <div className="flex-1 p-6 sm:p-8 bg-slate-50/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-3xl backdrop-blur-sm shadow-xs hover:shadow-md transition-shadow">
            <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
              <Code className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">
              Practical Engineering
            </h3>
            <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
              Use cutting-edge frameworks like Next.js, React, and robust cloud
              infrastructure to solve real-world challenges, following a proven
              production-ready path.
            </p>
          </div>

          <Divider className="hidden md:flex" />

          {/* Feature 2 */}
          <div className="flex-1 p-6 sm:p-8 bg-slate-50/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-3xl backdrop-blur-sm shadow-xs hover:shadow-md transition-shadow">
            <div className="mx-auto w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-blue/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
              <BrainCircuit className="w-8 h-8 text-brand-blue" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">
              Modern AI Tech Stack
            </h3>
            <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
              Deploy intelligent voice agents, custom LLM pipelines, and automated
              CRM workflows engineered to handle enterprise-level concurrency.
            </p>
          </div>

          <Divider className="hidden md:flex" />

          {/* Feature 3 */}
          <div className="flex-1 p-6 sm:p-8 bg-slate-50/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-3xl backdrop-blur-sm shadow-xs hover:shadow-md transition-shadow">
            <div className="mx-auto w-16 h-16 bg-brand-coral/10 rounded-2xl flex items-center justify-center mb-6 border border-brand-coral/30 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
              <Zap className="w-8 h-8 text-brand-coral" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">
              Fast & Reliable Delivery
            </h3>
            <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm mx-auto">
              Transparent project milestones, rapid prototyping within days, and
              direct communication with senior engineers throughout development.
            </p>
          </div>
        </div>
      </section>

      {/* --- WHY WE DO WHAT WE DO SECTION --- */}
      <section className="w-full py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-black/50">
        <div className="max-w-6xl mx-auto">
          {/* Section Heading & Subtitle */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-200/60 dark:bg-white/10 text-slate-800 dark:text-gray-200 text-xs font-semibold uppercase tracking-wider mb-3">
              Our Core Principles
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
              Why We Do What We Do
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-base md:text-lg font-normal leading-relaxed">
              Our passion for engineering intelligent systems and frictionless web
              architecture guides every solution we build for our partners.
            </p>
          </div>

          {/* 2-Column Asymmetrical Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-6">
              {/* Card 1: Our Story */}
              <div className="bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-800/30 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
                <div className="w-full h-52 md:h-60 mb-6 rounded-2xl overflow-hidden shadow-xs">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                    alt="AAICY Early Days"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-bold tracking-widest text-blue-700 dark:text-blue-400 uppercase mb-3">
                  OUR MISSION
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium text-base md:text-lg leading-snug max-w-md mb-6">
                  Take a trip through AAICY's journey — from early automation
                  prototypes to enterprise-grade AI calling agents and web solutions.
                </p>
                <Link
                  href="/about-us"
                  aria-label="Learn more about Our Story"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors mt-auto inline-flex items-center justify-center p-2.5 rounded-full bg-blue-100/70 dark:bg-blue-900/40"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>

              {/* Card 2: Safety & Privacy */}
              <div className="bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-800/30 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg flex-1 justify-center">
                <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                </div>
                <span className="text-xs font-bold tracking-widest text-rose-700 dark:text-rose-400 uppercase mb-3">
                  AI SAFETY & PRIVACY
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium text-base md:text-lg leading-snug max-w-md mb-6">
                  We are committed to building secure, GDPR-compliant workflows
                  that protect sensitive customer data across all automated
                  touchpoints.
                </p>
                <Link
                  href="/contact-form"
                  aria-label="Learn more about AI Safety & Privacy"
                  className="text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors mt-auto inline-flex items-center justify-center p-2.5 rounded-full bg-rose-100/70 dark:bg-rose-900/40"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-6">
              {/* Card 3: Business Empowerment */}
              <div className="bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/30 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg flex-1 justify-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <span className="text-xs font-bold tracking-widest text-emerald-700 dark:text-emerald-400 uppercase mb-3">
                  BUSINESS EMPOWERMENT
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium text-base md:text-lg leading-snug max-w-md mb-6">
                  Discover how 24/7 conversational AI and automated CRM pipelines
                  help businesses eliminate missed leads and scale revenue
                  effortlessly.
                </p>
                <Link
                  href="/services-list"
                  aria-label="Learn more about Business Empowerment"
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors mt-auto inline-flex items-center justify-center p-2.5 rounded-full bg-emerald-100/70 dark:bg-emerald-900/40"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>

              {/* Card 4: Commitments */}
              <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/30 rounded-3xl p-8 md:p-10 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg">
                <div className="w-full h-52 md:h-60 mb-6 rounded-2xl overflow-hidden shadow-xs">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
                    alt="Engineering Standards"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs font-bold tracking-widest text-amber-700 dark:text-amber-400 uppercase mb-3">
                  ENGINEERING EXCELLENCE
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium text-base md:text-lg leading-snug max-w-md mb-6">
                  From sub-100ms API responses to 99.9% voice uptime, our solutions
                  adhere to rigorous engineering standards and clean code
                  architecture.
                </p>
                <Link
                  href="/services-list"
                  aria-label="Learn more about Commitments"
                  className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 transition-colors mt-auto inline-flex items-center justify-center p-2.5 rounded-full bg-amber-100/70 dark:bg-amber-900/40"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arrow Scroll base */}
      <BlurTextScroller />
    </div>
  );
}
