"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import type { Locale } from "../content";

type Props = {
  locale: Locale;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
};

const easePremium: [number, number, number, number] = [0.2, 0.8, 0.2, 1];

// Bilingual scrolling texts - Gen Z Style
const scrollingTextsId = [
  { problem: "KRS-an masih manual?", solution: "Auto-generate aja." },
  { problem: "Takut salah ambil matkul?", solution: "AI pilihin yang worth it." },
  { problem: "Jadwal bentrok bikin pusing?", solution: "Kita atur sampe rapi." },
  { problem: "Overthinking soal IPK?", solution: "Tenang, dipantau 24/7." },
  { problem: "Bingung semester depan?", solution: "Roadmap udah disiapin." },
  { problem: "Dosen wali slow respond?", solution: "Tanya AI, langsung jawab." },
];

const scrollingTextsEn = [
  { problem: "Still planning manually?", solution: "Just auto-generate it." },
  { problem: "Scared of wrong classes?", solution: "AI picks what's worth it." },
  { problem: "Conflicting schedules?", solution: "We sort it out perfectly." },
  { problem: "Overthinking your GPA?", solution: "Relax, we monitor it 24/7." },
  { problem: "Confused about next semester?", solution: "Roadmap is ready." },
  { problem: "Advisor slow to respond?", solution: "Ask AI, instant answer." },
];

export function Hero({ locale, onPrimaryAction, onSecondaryAction }: Props) {
  const reducedMotion = useReducedMotion() ?? false;
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const scrollingTexts = locale === "id" ? scrollingTextsId : scrollingTextsEn;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % scrollingTexts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [scrollingTexts.length]);

  const parent = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easePremium },
    },
  };

  const subtitleText = locale === "id" 
    ? "Asisten akademik personal lo. Kita bantuin susun jadwal anti-bentrok, pilih matkul yang oke buat karir, dan jagain IPK biar tetep aman. Kuliah jadi berasa easy mode."
    : "Your personal academic assistant. We help build conflict-free schedules, pick career-aligned courses, and keep your GPA safe. Making college feel like easy mode.";

  const ctaPrimary = locale === "id" ? "Coba Sekarang" : "Try Now";
  const ctaSecondary = locale === "id" ? "Lihat Fitur" : "See Features";
  const ctaContact = locale === "id" ? "Hubungi Kami" : "Contact Us";

  return (
    <section className="relative isolate overflow-hidden min-h-screen flex flex-col items-center justify-center pb-20 pt-16 sm:pb-28">
      
      <div className="w-full max-w-7xl px-6 lg:px-8 flex flex-col items-center z-10">
        
        {/* BIG BRAND TITLE - Clean, Title Case, Centered */}
        <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 text-center flex flex-col items-center relative"
        >
            <div className="relative inline-block">
                <img 
                    src="/logo.svg" 
                    alt="Logo" 
                    className="absolute -top-3 -left-3 sm:-top-5 sm:-left-4 md:-top-6 md:-left-5 lg:-top-10 lg:-left-10 w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-40 lg:h-40 invert opacity-90 z-10"
                />
                <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter text-white select-none leading-none relative z-0">
                    arah.ai
                </h1>
            </div>
            <p className="mt-8 md:mt-10 text-sm md:text-base text-neutral-400 font-medium tracking-[0.2em] uppercase opacity-70">
                {locale === 'id' ? 'Asisten Akademik Otomatis' : 'Autonomous Academic Agent'}
            </p>
        </motion.div>

        <motion.div
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto max-w-5xl text-center flex flex-col items-center w-full"
        >

          {/* Combined Pill Button Group - Centered */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center"
          >
             <div className="inline-flex items-center p-1 md:p-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-xl transition-transform hover:scale-[1.02]">
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium text-neutral-300 hover:text-white transition-colors"
                >
                  {ctaSecondary}
                </button>
                <button
                   type="button"
                   className="px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium text-neutral-300 hover:text-white transition-colors"
                >
                   {ctaContact}
                </button>
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="px-5 py-2.5 md:px-8 md:py-3 rounded-full bg-white text-black text-xs md:text-sm font-bold hover:bg-neutral-200 transition-colors flex items-center gap-2"
                >
                  {ctaPrimary}
                  <svg className="w-3.5 h-3.5 md:w-4 md:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14m-7-7 7 7-7 7"/>
                  </svg>
                </button>
             </div>
          </motion.div>


        </motion.div>
      </div>
    </section>
  );
}
