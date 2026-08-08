"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("AAICY Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-white dark:bg-black text-slate-900 dark:text-white transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-gradient-to-tr from-red-500/20 to-orange-500/20 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="bg-red-500/10 p-6 rounded-full mb-8 border border-red-500/30">
        <AlertTriangle className="w-16 h-16 text-red-500" />
      </div>
      <h1 className="text-4xl font-extrabold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
        Something went wrong!
      </h1>
      <p className="text-slate-600 dark:text-gray-400 max-w-md text-center mb-10">
        We encountered an unexpected error. Please try again or return home.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={() => reset()}
          className="group inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-semibold rounded-full hover:bg-slate-800 dark:hover:bg-gray-200 transition-all duration-300 shadow-md hover:scale-105"
        >
          <RotateCcw className="w-4 h-4 group-active:-rotate-180 transition-transform" />
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border border-slate-300 dark:border-white/20 font-semibold rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-all duration-300 text-slate-900 dark:text-white"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
