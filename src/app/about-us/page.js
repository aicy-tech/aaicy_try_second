"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Workflow,
  Globe,
  Bot,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Cpu,
  Layers,
} from "lucide-react";
import gsap from "gsap";

const services = [
  {
    title: "24/7 AI Calling Agents",
    description:
      "Never miss a booking or client inquiry. Our voice agents handle customer calls, take orders, and qualify leads around the clock.",
    icon: PhoneCall,
  },
  {
    title: "CRM & Workflow Automation",
    description:
      "Automate repetitive business operations. We build pipelines that nurture leads and sync data across platforms effortlessly.",
    icon: Workflow,
  },
  {
    title: "Custom Web Development",
    description:
      "Scalable web applications built with Next.js 15, robust backends, and sleek animations designed to convert visitors.",
    icon: Globe,
  },
  {
    title: "Autonomous AI Chatbots",
    description:
      "Context-aware AI assistants trained on your proprietary data to provide instant, 24/7 client support.",
    icon: Bot,
  },
];

const engineeringStandards = [
  "Sub-100ms API Response Benchmarks",
  "Strict TypeScript & Component Modularity",
  "GDPR & Data Privacy Compliant AI Pipelines",
  "Mobile-First & Pixel-Perfect UI/UX",
  "99.9% Voice Agent Uptime Architecture",
];

export default function AboutUs() {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(
        ".animate-up",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden pt-32 pb-24 bg-white dark:bg-black text-slate-900 dark:text-white min-h-screen transition-colors duration-300"
    >
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[700px] bg-brand-coral/10 dark:bg-brand-coral/15 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-purple/10 dark:bg-brand-purple/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20 animate-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-coral" />
            About AAICY
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-950 dark:text-white">
            Engineering the Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-orange-500 to-brand-purple">
              Web & Artificial Intelligence
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            AAICY is an elite digital engineering studio dedicated to helping
            visionaries, modern startups, and growing enterprises automate operations
            and scale through cutting-edge web apps and autonomous AI agents.
          </p>
        </div>

        {/* Mission & Standards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Mission Card */}
          <div className="animate-up bg-slate-50/90 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-brand-coral/10 flex items-center justify-center mb-6">
              <Layers className="w-6 h-6 text-brand-coral" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-900 dark:text-white">
              Our Mission
            </h2>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
              To empower modern businesses with flawless software architecture and
              intelligent automation. We believe that marrying modern web design
              with autonomous AI agents unlocks unmatched operational leverage,
              allowing our clients to operate 24/7 without growing their headcount.
            </p>
          </div>

          {/* Standards Card */}
          <div className="animate-up bg-slate-50/90 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-900 dark:text-white">
              Our Engineering Standards
            </h2>
            <ul className="space-y-3.5">
              {engineeringStandards.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-slate-700 dark:text-gray-300 text-sm sm:text-base font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Core Offerings Highlights */}
        <div className="mb-24">
          <div className="text-center mb-12 animate-up">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              What Sets Our Solutions Apart
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-base max-w-xl mx-auto">
              Engineered with production reliability, high security, and clean code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="animate-up bg-slate-50/80 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-8 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-slate-200/70 dark:bg-white/10 rounded-2xl flex items-center justify-center mb-5 text-brand-coral">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="animate-up rounded-3xl bg-gradient-to-r from-brand-coral/10 via-brand-purple/10 to-brand-blue/10 border border-brand-coral/20 p-8 sm:p-12 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to build with AAICY?
          </h3>
          <p className="text-slate-600 dark:text-gray-300 text-base mb-8 max-w-xl mx-auto">
            Let's discuss your project requirements and scope a custom web or AI
            automation solution tailored for your business.
          </p>
          <Link
            href="/contact-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-coral text-white font-semibold rounded-full hover:opacity-90 transition shadow-lg shadow-brand-coral/20"
          >
            Schedule a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
