"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Globe,
  Palette,
  Cpu,
  Bot,
  PhoneCall,
  Database,
  Share2,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";

export default function ServicesList() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "Service",
        position: 1,
        name: "Website Development",
        description:
          "We build scalable, robust web applications using Next.js, React, and modern full-stack architectures.",
      },
      {
        "@type": "Service",
        position: 2,
        name: "Website Designing (UI/UX)",
        description:
          "We craft stunning user interfaces and seamless digital experiences with modern design systems.",
      },
      {
        "@type": "Service",
        position: 3,
        name: "Workflow & AI Automation",
        description:
          "Automate repetitive business operations and streamline data pipelines.",
      },
      {
        "@type": "Service",
        position: 4,
        name: "AI Voice Calling Agents",
        description:
          "24/7 inbound & outbound automated human-like phone calls for lead qualification and booking.",
      },
      {
        "@type": "Service",
        position: 5,
        name: "CRM & Lead Pipeline Sync",
        description:
          "Keep client leads and data synced across all tools and databases automatically.",
      },
      {
        "@type": "Service",
        position: 6,
        name: "Autonomous AI Assistants",
        description:
          "Smart AI agents trained on proprietary data to handle complex inquiries around the clock.",
      },
      {
        "@type": "Service",
        position: 7,
        name: "Omni-Channel Social Automation",
        description:
          "Connect WhatsApp, Instagram, Facebook, and Gmail in one unified automated workflow.",
      },
      {
        "@type": "Service",
        position: 8,
        name: "Technical Consulting & Strategy",
        description:
          "Expert guidance to plan, scale, and secure your software and AI infrastructure.",
      },
    ],
  };

  const cardsRef = useRef([]);
  const titleRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const services = [
    {
      id: "web-dev",
      title: "Website Development",
      category: "Engineering",
      description:
        "Fast, scalable, and production-ready web applications built with Next.js 15, React, and robust TypeScript architectures.",
      deliverables: [
        "Full-Stack Next.js Architecture",
        "SEO & Sub-second Page Speed",
        "Custom API & Database Integration",
      ],
      icon: <Globe className="w-8 h-8 text-blue-500" />,
      tagColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
      hoverColor: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    },
    {
      id: "web-design",
      title: "Website Design (UI/UX)",
      category: "Creative Direction",
      description:
        "World-class interfaces and interactive design systems that build immediate trust. Modern typography, glassmorphism, and sleek GSAP animations.",
      deliverables: [
        "Figma Wireframes & Interactive Prototypes",
        "Buttery-Smooth Micro-Interactions",
        "Complete Design System & Style Guide",
      ],
      icon: <Palette className="w-8 h-8 text-pink-500" />,
      tagColor: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
      hoverColor: "hover:border-pink-500/50 hover:shadow-pink-500/10",
    },
    {
      id: "ai-auto",
      title: "Workflow & AI Automation",
      category: "Operations",
      description:
        "Automate repetitive business operations to save massive time and costs. Connect disparate tools and let AI orchestrate complex tasks.",
      deliverables: [
        "Custom Multi-App Workflow Pipelines",
        "Webhook & Event-Driven Triggers",
        "Automated PDF & Document Processing",
      ],
      icon: <Cpu className="w-8 h-8 text-purple-500" />,
      tagColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
      hoverColor: "hover:border-purple-500/50 hover:shadow-purple-500/10",
    },
    {
      id: "voice-agent",
      title: "AI Voice Calling Agents",
      category: "Intelligent Systems",
      description:
        "Human-like conversational voice bots that handle incoming client calls, book appointments directly onto your calendar, and qualify sales leads 24/7.",
      deliverables: [
        "Natural Voice Latency (<600ms)",
        "Automated Calendar & CRM Booking",
        "Inbound & Outbound Campaign Setup",
      ],
      icon: <PhoneCall className="w-8 h-8 text-indigo-500" />,
      tagColor: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
      hoverColor: "hover:border-indigo-500/50 hover:shadow-indigo-500/10",
    },
    {
      id: "crm-auto",
      title: "CRM & Lead Pipeline Sync",
      category: "Operations",
      description:
        "Keep client leads and data synced across HubSpot, GoHighLevel, Notion, or custom SQL databases without manual data entry.",
      deliverables: [
        "Real-Time Lead Routing & Alerts",
        "Automated Email & SMS Follow-ups",
        "Clean Deduplication & Data Formatting",
      ],
      icon: <Database className="w-8 h-8 text-amber-500" />,
      tagColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
      hoverColor: "hover:border-amber-500/50 hover:shadow-amber-500/10",
    },
    {
      id: "ai-assistants",
      title: "Autonomous AI Assistants",
      category: "Intelligent Systems",
      description:
        "Smart AI agents and chatbots trained on your internal documentation and FAQs to resolve client inquiries instantly with precision.",
      deliverables: [
        "Custom Knowledge Base (RAG) Setup",
        "Hallucination-Guarded Responses",
        "Seamless Human-Handoff Protocol",
      ],
      icon: <Bot className="w-8 h-8 text-emerald-500" />,
      tagColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      hoverColor: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    },
    {
      id: "omni-auto",
      title: "Omni-Channel Social Automation",
      category: "Operations",
      description:
        "Connect WhatsApp, Instagram DMs, Facebook Messenger, and Gmail into one central automated dashboard with AI auto-replies.",
      deliverables: [
        "WhatsApp Business API Integration",
        "Instagram & Facebook DM Automation",
        "Automated Lead Capture from Socials",
      ],
      icon: <Share2 className="w-8 h-8 text-cyan-500" />,
      tagColor: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
      hoverColor: "hover:border-cyan-500/50 hover:shadow-cyan-500/10",
    },
    {
      id: "consulting",
      title: "Technical Consulting & Strategy",
      category: "Engineering",
      description:
        "Expert architectural guidance to plan, modernize, secure, and scale your web applications and AI infrastructure for long-term growth.",
      deliverables: [
        "Tech Stack & Infrastructure Audit",
        "Security & GDPR Data Compliance",
        "1-on-1 Roadmap & Scoping Sessions",
      ],
      icon: <GraduationCap className="w-8 h-8 text-rose-500" />,
      tagColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
      hoverColor: "hover:border-rose-500/50 hover:shadow-rose-500/10",
    },
  ];

  const categories = ["All", "Engineering", "Intelligent Systems", "Operations", "Creative Direction"];

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((s) => s.category === activeCategory);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power4.out" }
    );
  }, []);

  useEffect(() => {
    if (cardsRef.current.length > 0) {
      gsap.fromTo(
        cardsRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }
  }, [activeCategory]);

  return (
    <div className="relative pt-32 pb-24 min-h-screen bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-gradient-to-tr from-brand-coral/15 via-brand-purple/15 to-brand-blue/15 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-coral" />
            Full-Spectrum Digital Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-950 dark:text-white">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-orange-500 to-brand-purple">
              Services
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            All 8 core technical and AI solutions engineered by AAICY to elevate
            your brand, automate workflows, and accelerate growth.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-slate-900 dark:bg-white text-white dark:text-black shadow-sm"
                    : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200/80 dark:border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`bg-slate-50/90 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between group ${service.hoverColor} hover:shadow-xl dark:hover:shadow-2xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-white dark:bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xs border border-slate-200/60 dark:border-white/10 transition-transform duration-300 group-hover:scale-105">
                    {service.icon}
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full border ${service.tagColor}`}
                  >
                    {service.category}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h2>
                <p className="text-slate-600 dark:text-gray-400 text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 mb-8 pt-4 border-t border-slate-200/60 dark:border-white/5">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-gray-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact-form"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-brand-coral dark:hover:text-brand-coral transition-colors pt-2 group-hover:gap-3"
              >
                Inquire about {service.title}{" "}
                <ArrowRight className="w-4 h-4 text-brand-coral" />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Contact CTA */}
        <div className="mt-20 text-center rounded-3xl bg-slate-50/80 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 p-8 sm:p-12 max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-3">
            Need a Custom Combined Solution?
          </h3>
          <p className="text-slate-600 dark:text-gray-400 text-base mb-8 max-w-xl mx-auto">
            Most businesses combine Web Development with AI Voice Agents and CRM
            Pipelines. Let's design a custom package for your specific goals.
          </p>
          <Link
            href="/contact-form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-coral text-white font-semibold rounded-full hover:opacity-95 transition shadow-lg shadow-brand-coral/25 text-base"
          >
            Get Custom Project Scope <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
