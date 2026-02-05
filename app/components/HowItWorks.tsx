"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Locale } from "../content";

type Props = {
  locale: Locale;
};

const stepsId = [
  {
    number: "01",
    title: "Masukin Data",
    description: "Input nilai dan jadwal. Lebih cepat dari antri di TU.",
  },
  {
    number: "02",
    title: "AI Analisis",
    description: "AI proses dalam detik. Ga perlu tunggu dosen bales chat.",
  },
  {
    number: "03",
    title: "Terima Rencana",
    description: "Jadwal optimal langsung jadi. Tanpa drama bentrok.",
  },
];

const stepsEn = [
  {
    number: "01",
    title: "Input Your Data",
    description: "Enter grades and schedule. Faster than queuing at admin.",
  },
  {
    number: "02",
    title: "AI Analysis",
    description: "AI processes in seconds. No waiting for advisor replies.",
  },
  {
    number: "03",
    title: "Get Your Plan",
    description: "Optimal schedule ready instantly. No conflict drama.",
  },
];

// --- ANIMASI HELPER ---
function reveal(reducedMotion: boolean, delay = 0) {
  return {
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }
  } as const;
}

export function HowItWorks({ locale }: Props) {
  const reducedMotion = useReducedMotion() ?? false;
  const steps = locale === "id" ? stepsId : stepsEn;
  const title = locale === "id" ? "Gimana caranya?" : "How it works?";
  const subtitle = locale === "id" ? "3 langkah. Lebih simpel dari urus surat di kampus." : "3 steps. Simpler than campus bureaucracy.";

  return (
    <section id="how" className="relative overflow-hidden py-28 sm:py-36">
      
      <div className="container-px mx-auto max-w-7xl px-6 lg:px-8 relative">
        
        {/* Header Section */}
        <motion.div {...reveal(reducedMotion, 0)} className="mx-auto max-w-2xl text-center mb-20">
          <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase mb-4 block">
            {locale === "id" ? "PROSESNYA" : "PROCESS"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-500">
            {subtitle}
          </p>
        </motion.div>

        {/* Steps - Horizontal Layout */}
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                {...reveal(reducedMotion, 0.15 + i * 0.12)}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl bg-neutral-900/50 border border-neutral-800 p-8 transition-all duration-500 hover:bg-neutral-900 hover:border-neutral-700">
                  {/* Step number */}
                  <div className="mb-6">
                    <span className="text-6xl font-light text-neutral-700 font-mono">
                      {step.number}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-medium text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}