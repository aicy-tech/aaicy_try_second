"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Globe,
  Mail,
  MessageCircle,
  PhoneCall,
  Share2,
  Sparkles,
  Zap,
} from "lucide-react";
import { plusJakartaSans } from "../../lib/fonts";
import IntegrationsSupported from "../../components/IntegrationsSupported";

const HOT_PRODUCTS = [
  {
    id: "voice-agent",
    badge: "Most Popular",
    title: "AI Voice Calling Agent",
    headline: "24/7 human-like calls that qualify, book, and follow up.",
    description:
      "Deploy inbound and outbound voice agents that handle support, sales, reminders, and appointment scheduling with natural conversation and CRM sync.",
    icon: PhoneCall,
    accent: "from-violet-600 to-indigo-600",
    glow: "shadow-violet-500/25",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
    stats: ["99.9% uptime", "< 2s response", "CRM-ready"],
  },
  {
    id: "web-dev",
    badge: "Enterprise Grade",
    title: "Website Development",
    headline: "Fast, conversion-focused sites built on modern stacks.",
    description:
      "Production-ready Next.js applications with SEO, analytics, animations, and scalable architecture — engineered to turn traffic into revenue.",
    icon: Globe,
    accent: "from-sky-500 to-blue-600",
    glow: "shadow-sky-500/25",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    stats: ["Next.js & React", "Core Web Vitals", "Launch-ready"],
  },
  {
    id: "social-auto",
    badge: "Growth Engine",
    title: "Social Media Automation",
    headline: "Publish, engage, and convert across every channel.",
    description:
      "Automate content creation, DMs, comment-to-DM flows, and multi-platform posting for Instagram, Facebook, LinkedIn, and more.",
    icon: Share2,
    accent: "from-orange-500 to-rose-500",
    glow: "shadow-orange-500/25",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1400&q=80",
    stats: ["Multi-channel", "AI content", "Auto engagement"],
  },
];

const PLATFORM_AUTOMATIONS = [
  {
    name: "Gmail Agent",
    description: "Reads, drafts, and responds to emails in your brand voice.",
    icon: Mail,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  {
    name: "WhatsApp",
    description: "Smart replies, lead capture, and workflow triggers on WA.",
    icon: MessageCircle,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    name: "Instagram & Facebook",
    description: "DM bots, comment automation, and social lead funnels.",
    icon: Share2,
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    name: "Notion",
    description: "Sync docs, tasks, and databases into live automations.",
    icon: Bot,
    color: "text-neutral-700 dark:text-neutral-200",
    bg: "bg-neutral-500/10",
  },
  {
    name: "Monday.com",
    description: "Pipeline updates, task routing, and team notifications.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    name: "Google Sheets",
    description: "Live data sync, reporting, and trigger-based workflows.",
    icon: Sparkles,
    color: "text-green-600",
    bg: "bg-green-500/10",
  },
];

const MORE_SERVICES = [
  {
    title: "CRM Integration",
    description: "HubSpot, Salesforce, Pipedrive — leads flow automatically.",
  },
  {
    title: "UI/UX Design",
    description: "Premium interfaces with motion design and design systems.",
  },
  {
    title: "Workflow Automation",
    description: "Connect 500+ apps with intelligent routing and logic.",
  },
  {
    title: "AI Assistants",
    description: "Custom chatbots trained on your docs, SOPs, and data.",
  },
  {
    title: "Lead Generation",
    description: "Outbound sequences, enrichment, and qualification bots.",
  },
  {
    title: "Tech Consulting",
    description: "Architecture reviews, scaling strategy, and AI roadmaps.",
  },
];

const TRUST_METRICS = [
  { value: "618K+", label: "Automations delivered" },
  { value: "24/7", label: "Agent availability" },
  { value: "40+", label: "Platforms integrated" },
  { value: "99.9%", label: "Voice uptime SLA" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ServicesList() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: HOT_PRODUCTS.map((product, index) => ({
      "@type": "Service",
      position: index + 1,
      name: product.title,
      description: product.description,
    })),
  };

  return (
    <div
      className={`${plusJakartaSans.className} relative min-h-screen bg-white pt-28 pb-0 text-neutral-900 dark:bg-neutral-950 dark:text-white`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-sky-50 via-white to-transparent dark:from-sky-950/30 dark:via-neutral-950 dark:to-transparent" />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
            <Sparkles className="h-3.5 w-3.5 text-sky-500" />
            Products & Services
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Ship faster with{" "}
            <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 bg-clip-text text-transparent">
              AI-powered systems
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            From voice agents that never sleep to websites that convert and
            automations across Gmail, WhatsApp, and your entire stack — AAICY
            builds the infrastructure modern businesses run on.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact-form"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#hot-products"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-8 py-3.5 text-sm font-semibold text-neutral-800 transition hover:border-neutral-300 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              Explore products
            </Link>
          </div>
        </motion.div>

        {/* Trust metrics */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mt-20 grid grid-cols-2 gap-4 rounded-3xl border border-neutral-200/80 bg-white/70 p-6 backdrop-blur dark:border-white/10 dark:bg-white/5 md:grid-cols-4 md:p-8"
        >
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="text-2xl font-bold tracking-tight md:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 md:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Hot Products */}
      <section id="hot-products" className="relative mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              Hot Products
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Built for revenue, not demos
            </h2>
          </div>
          <p className="max-w-md text-neutral-600 dark:text-neutral-400">
            Our flagship offerings — production-tested, customer-proven, and
            ready to deploy in days, not months.
          </p>
        </div>

        <div className="space-y-8">
          {HOT_PRODUCTS.map((product, index) => {
            const Icon = product.icon;
            const reversed = index % 2 === 1;

            return (
              <motion.article
                key={product.id}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className={`group overflow-hidden rounded-[2rem] border border-neutral-200/80 bg-white shadow-xl shadow-neutral-200/40 transition hover:shadow-2xl dark:border-white/10 dark:bg-neutral-900 dark:shadow-none ${
                  reversed ? "lg:flex-row-reverse" : ""
                } flex flex-col lg:flex-row`}
              >
                <div className="relative h-56 shrink-0 overflow-hidden sm:h-64 lg:h-auto lg:w-[46%]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${product.accent} opacity-20 mix-blend-multiply`}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center p-8 md:p-10 lg:p-12">
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
                    {product.badge}
                  </span>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-lg ${product.glow}`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="text-2xl font-bold md:text-3xl">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-lg font-medium text-neutral-800 dark:text-neutral-200">
                    {product.headline}
                  </p>
                  <p className="mt-3 text-neutral-600 dark:text-neutral-400">
                    {product.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-3">
                    {product.stats.map((stat) => (
                      <li
                        key={stat}
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:text-neutral-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        {stat}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact-form"
                    className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-600 transition hover:gap-3 dark:text-sky-400"
                  >
                    Request a demo <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Integrations supported — Figma design */}
      <IntegrationsSupported />

      {/* Platform automations */}
      <section className="relative mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-neutral-200/80 bg-gradient-to-br from-neutral-50 to-white p-8 dark:border-white/10 dark:from-neutral-900 dark:to-neutral-950 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Platform automations
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              One stack. Every platform you use.
            </h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">
              Gmail agents that read and reply natively. WhatsApp, Instagram,
              and Facebook automations. Notion, Monday.com, Google Sheets, and
              dozens more — wired into a single intelligent workflow.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORM_AUTOMATIONS.map((platform, index) => {
              const Icon = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  className="rounded-2xl border border-neutral-200/80 bg-white p-6 transition hover:border-sky-300 hover:shadow-lg dark:border-white/10 dark:bg-neutral-900 dark:hover:border-sky-500/40"
                >
                  <span
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${platform.bg}`}
                  >
                    <Icon className={`h-6 w-6 ${platform.color}`} />
                  </span>
                  <h3 className="text-lg font-semibold">{platform.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {platform.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* More services grid */}
      <section className="relative mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Everything else you need to scale
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">
            Full-service engineering, design, and AI — from first prototype to
            enterprise deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              className="rounded-2xl border border-neutral-200/80 bg-white p-6 dark:border-white/10 dark:bg-neutral-900"
            >
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bottom CTA banner */}
      <section className="relative mx-auto mt-28 max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-neutral-900 via-neutral-800 to-sky-950 px-8 py-16 text-center md:px-16 md:py-20"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.25),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.2),transparent_50%)]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">
              Start building today
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
              Ready to automate your business with AI?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-300">
              Tell us your goals — we&apos;ll architect voice agents, web
              products, and platform automations tailored to your growth.
            </p>
            <Link
              href="/contact-form"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-base font-semibold text-neutral-900 transition hover:bg-neutral-100"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
