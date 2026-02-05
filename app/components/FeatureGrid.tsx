"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarCheck2,
  Target,
  TrendingUp,
  Clock,
} from "lucide-react";
import type { Locale } from "../content";

type Props = {
  locale: Locale;
};

const featuresId = [
  {
    icon: CalendarCheck2,
    title: "Jadwal Otomatis",
    description: "Susun jadwal tanpa bentrok. Ga perlu refresh SIAKAD 100x.",
  },
  {
    icon: Target,
    title: "Planning Semester",
    description: "Rencana matkul based on data. Bukan kata senior yang lulus 7 tahun.",
  },
  {
    icon: TrendingUp,
    title: "Perbaikan Nilai",
    description: "Strategi recovery IPK. Karena remedial aja ga cukup.",
  },
  {
    icon: Clock,
    title: "Manajemen Waktu",
    description: "Optimasi jadwal belajar. AI ga pernah telat kayak jadwal kuliah.",
  },
];

const featuresEn = [
  {
    icon: CalendarCheck2,
    title: "Auto Scheduling",
    description: "Build conflict-free schedules. No refreshing the portal 100x.",
  },
  {
    icon: Target,
    title: "Semester Planning",
    description: "Course plans based on data. Not advice from 7-year seniors.",
  },
  {
    icon: TrendingUp,
    title: "Grade Recovery",
    description: "GPA recovery strategy. Because retakes aren't always enough.",
  },
  {
    icon: Clock,
    title: "Time Management",
    description: "Optimized study schedule. AI is never late like class schedules.",
  },
];

// --- ANIMASI ---
function cardMotion(reducedMotion: boolean, delay = 0) {
  return {
    initial: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.5, delay, ease: [0.25, 0.4, 0.25, 1] }
  } as const;
}

export function FeatureGrid({ locale }: Props) {
  const reducedMotion = useReducedMotion() ?? false;
  const features = locale === "id" ? featuresId : featuresEn;
  const title = locale === "id" ? "Apa yang bisa Arah AI lakuin?" : "What can Arah AI do?";
  const subtitle = locale === "id" 
    ? "Semua yang kampus harusnya bisa lakuin. Tapi ga." 
    : "Everything your university should do. But doesn't.";

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      
      <div className="container-px mx-auto max-w-7xl px-6 lg:px-8 relative">
        
        {/* --- HEADER --- */}
        <motion.div
          {...cardMotion(reducedMotion, 0)}
          className="mx-auto max-w-2xl text-center mb-20"
        >
          <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase mb-4 block">
            {locale === "id" ? "FITUR" : "FEATURES"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-500">
            {subtitle}
          </p>
        </motion.div>

        {/* --- BENTO GRID --- */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              {...cardMotion(reducedMotion, 0.1 + index * 0.08)}
              className="group relative"
            >
              <div className="relative flex flex-col h-full overflow-hidden rounded-2xl bg-neutral-900/50 border border-neutral-800 p-8 transition-all duration-500 hover:bg-neutral-900 hover:border-neutral-700">
                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-800 transition-all duration-300 group-hover:bg-neutral-700">
                  <feature.icon className="h-6 w-6 text-neutral-400 transition-colors duration-300 group-hover:text-white" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-medium text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}