"use client";

import { useState, useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, ArrowRight, Loader2, Sparkles } from "lucide-react";
import gsap from "gsap";
import toast from "react-hot-toast";
import { Turnstile } from "@marsidev/react-turnstile";
import { processContactForm } from "../actions/contact";

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-4 bg-gradient-to-r from-brand-coral to-orange-600 text-white font-semibold rounded-xl hover:opacity-95 transition-opacity shadow-lg shadow-brand-coral/25 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
    >
      {pending ? (
        <>
          Sending <Loader2 className="w-5 h-5 animate-spin" />
        </>
      ) : (
        <>
          Send Message <ArrowRight className="w-5 h-5" />
        </>
      )}
    </button>
  );
}

export default function ContactForm() {
  const [isSent, setIsSent] = useState(false);

  const headerRef = useRef(null);
  const formRef = useRef(null);

  // Server Action Hook
  const [state, formAction] = useActionState(processContactForm, null);

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      setIsSent(true);
    } else if (state?.success === false) {
      toast.error(state.message);
    }
  }, [state]);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power4.out" }
    );
    gsap.fromTo(
      formRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power4.out", delay: 0.15 }
    );
  }, []);

  return (
    <div className="relative pt-32 pb-24 min-h-screen flex items-center justify-center bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
      {/* Background Gradient Disk */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-brand-coral/15 via-brand-purple/15 to-brand-blue/15 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-gray-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-coral" />
            Let's Talk
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-950 dark:text-white">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-coral via-orange-500 to-brand-purple">
              Touch
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-xl mx-auto">
            Let's discuss how our web development and AI agent solutions can
            automate and scale your business.
          </p>
        </div>

        <div
          ref={formRef}
          className="bg-slate-50/90 dark:bg-zinc-950/70 border border-slate-200/80 dark:border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md shadow-xl dark:shadow-2xl relative overflow-hidden"
        >
          {isSent ? (
            <div className="text-center py-16 animate-in fade-in zoom-in duration-500">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-5" />
              <h2 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
                Message Received!
              </h2>
              <p className="text-lg text-slate-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                Thank you for reaching out to AAICY. Our team will review your
                details and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setIsSent(false)}
                className="px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-black font-semibold rounded-full hover:opacity-90 transition flex items-center gap-2 mx-auto text-sm"
              >
                Send Another Inquiry <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form action={formAction} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 dark:text-gray-300"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-all text-sm"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 dark:text-gray-300"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-all text-sm"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-slate-700 dark:text-gray-300"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-all text-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="type"
                    className="block text-sm font-medium text-slate-700 dark:text-gray-300"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="type"
                    name="type"
                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-all appearance-none text-sm cursor-pointer"
                  >
                    <option value="Website Development">Website Development</option>
                    <option value="AI Voice Calling Agents">AI Voice Calling Agents</option>
                    <option value="CRM & Workflow Automation">CRM & Workflow Automation</option>
                    <option value="Custom AI Chatbots">Custom AI Chatbots</option>
                    <option value="General Consultation">General Consultation</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="concern"
                  className="block text-sm font-medium text-slate-700 dark:text-gray-300"
                >
                  Project Details & Goals *
                </label>
                <textarea
                  id="concern"
                  name="concern"
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-coral focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 transition-all resize-none text-sm"
                  placeholder="Tell us about your project, timeline, and what you're looking to achieve..."
                />
              </div>

              <div className="flex justify-center my-4">
                {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? (
                  <Turnstile siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
                ) : (
                  <input type="hidden" name="cf-turnstile-response" value="bypass-in-dev" />
                )}
              </div>

              <SendButton />
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
