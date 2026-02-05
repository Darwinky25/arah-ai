"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Locale } from "../content";

type Props = {
  locale: Locale;
};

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

export function ChatSection({ locale }: Props) {
  const reducedMotion = useReducedMotion() ?? false;

  const title = locale === "id" 
    ? "Siap punya asisten akademik yang beneran responsif?" 
    : "Ready for an academic assistant that actually responds?";
  
  const subtitle = locale === "id" 
    ? "Mulai sekarang. Gratis. Ga perlu birokrasi." 
    : "Start now. Free. No bureaucracy.";
  
  const cta = locale === "id" ? "Cobain Arah AI" : "Try Arah AI";

  return (
    <section className="relative py-28 sm:py-36 overflow-hidden">
      
      <div className="container-px mx-auto max-w-7xl px-6 lg:px-8 relative">
        <motion.div
          {...reveal(reducedMotion, 0)}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase mb-6 block">
            {locale === "id" ? "MULAI SEKARANG" : "GET STARTED"}
          </span>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-6 text-lg text-neutral-500">
            {subtitle}
          </p>
          <motion.div
            {...reveal(reducedMotion, 0.1)}
            className="mt-12"
          >
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center rounded-full bg-white px-10 py-4 text-lg font-medium text-black transition-all duration-300 hover:bg-neutral-200"
            >
              {cta}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}