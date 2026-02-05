"use client";

import { motion } from "framer-motion";
import type { Locale } from "../content";

export function FloatingNav({ locale, setLocale }: { locale: Locale, setLocale: (l: Locale) => void }) {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center p-1 rounded-full bg-black/30 backdrop-blur-xl border border-white/10 shadow-2xl"
      >
        <button
            onClick={() => setLocale("id")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                locale === "id" 
                ? "bg-white text-black shadow-lg" 
                : "text-neutral-400 hover:text-white"
            }`}
        >
            ID
        </button>
        <button
            onClick={() => setLocale("en")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                locale === "en" 
                ? "bg-white text-black shadow-lg" 
                : "text-neutral-400 hover:text-white"
            }`}
        >
            EN
        </button>
      </motion.div>
    </div>
  );
}
