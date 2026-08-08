"use client";

import React, { useState } from "react";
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
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// All 8 Core Services
const allServices = [
  {
    id: "web-dev",
    icon: <Globe className="w-6 h-6 text-blue-500" />,
    title: "Website Development",
    description:
      "Fast, responsive Next.js web applications built to convert visitors into clients.",
  },
  {
    id: "web-design",
    icon: <Palette className="w-6 h-6 text-pink-500" />,
    title: "Website Design (UI/UX)",
    description:
      "Modern visual design and glassmorphism crafted for seamless user experiences.",
  },
  {
    id: "ai-auto",
    icon: <Cpu className="w-6 h-6 text-purple-500" />,
    title: "Workflow Automation",
    description:
      "Automate repetitive business operations to save massive time and reduce overhead.",
  },
  {
    id: "voice-agent",
    icon: <PhoneCall className="w-6 h-6 text-indigo-500" />,
    title: "AI Voice Calling",
    description:
      "Automated human-like phone calls for 24/7 inbound appointment booking & sales.",
  },
  {
    id: "crm-auto",
    icon: <Database className="w-6 h-6 text-amber-500" />,
    title: "CRM Integration",
    description:
      "Keep client leads and data synced across all your tools and databases automatically.",
  },
  {
    id: "ai-agents",
    icon: <Bot className="w-6 h-6 text-emerald-500" />,
    title: "Autonomous AI Assistants",
    description:
      "Smart AI agents trained on your proprietary data to handle client inquiries 24/7.",
  },
  {
    id: "omni-auto",
    icon: <Share2 className="w-6 h-6 text-cyan-500" />,
    title: "Social Automation",
    description:
      "Connect WhatsApp, Instagram, Facebook, and Gmail in one unified automated workflow.",
  },
  {
    id: "consulting",
    icon: <GraduationCap className="w-6 h-6 text-rose-500" />,
    title: "Tech Consulting",
    description:
      "Expert guidance to plan, scale, and secure your software and AI infrastructure.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
  exit: {
    opacity: 0,
    y: 10,
    transition: { duration: 0.2 },
  },
};

export default function ServicesSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleServices = isExpanded ? allServices : allServices.slice(0, 4);

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      id="services"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
          Our Services
        </h2>
        <p className="text-slate-600 dark:text-gray-400 max-w-xl mx-auto text-base sm:text-lg">
          Scalable technical solutions engineered to accelerate your business growth.
        </p>
      </div>

      {/* Grid Container */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <AnimatePresence mode="popLayout">
          {visibleServices.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              exit="exit"
              className="group bg-slate-50/90 dark:bg-zinc-950/60 border border-slate-200/80 dark:border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-brand-coral/60 dark:hover:border-brand-coral/60 flex flex-col justify-between hover:shadow-lg dark:hover:shadow-2xl"
            >
              <div>
                <div className="mb-5 bg-white dark:bg-white/10 w-14 h-14 rounded-xl flex items-center justify-center shadow-xs border border-slate-200/60 dark:border-white/10 group-hover:scale-105 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <Link
                href="/services-list"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-coral hover:text-orange-600 transition-colors pt-2"
              >
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More / Show Less Toggle & Link */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          aria-controls="services"
          className="
            group flex items-center gap-2 px-7 py-3.5 
            rounded-full 
            bg-white dark:bg-zinc-900 
            border border-slate-200 dark:border-zinc-800 
            text-slate-900 dark:text-white font-medium text-sm
            shadow-xs hover:shadow-md 
            hover:border-brand-coral/50 dark:hover:border-brand-coral/50
            active:scale-95 
            transition-all duration-300 cursor-pointer
          "
        >
          <span>{isExpanded ? "Show Less" : "Show All 8 Services"}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-slate-500 group-hover:text-brand-coral transition-transform duration-300" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 group-hover:text-brand-coral transition-transform duration-300" />
          )}
        </button>

        <Link
          href="/services-list"
          className="px-7 py-3.5 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:text-slate-950 dark:hover:text-white font-medium text-sm hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
        >
          View Full Services Page
        </Link>
      </div>
    </section>
  );
}
