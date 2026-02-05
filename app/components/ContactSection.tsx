"use client";

import { motion } from "framer-motion";
import type { Locale } from "../content";

type Props = {
  locale: Locale;
};

export function ContactSection({ locale }: Props) {
  const content = {
    id: {
      eyebrow: "KONTAK",
      title: "Mau Kerjasama?",
      subtitle: "Tertarik kolaborasi atau punya masukan? Langsung email aja.",
      cta: "Kirim Email",
      email: "hello@arah.ai"
    },
    en: {
      eyebrow: "CONTACT",
      title: "Let's Collaborate",
      subtitle: "Interested in partnering or have feedback? Drop us an email.",
      cta: "Send Email",
      email: "hello@arah.ai"
    }
  };

  const text = locale === "id" ? content.id : content.en;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden border-t border-white/5" id="contact">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neutral-800/20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block mb-4 text-xs font-mono tracking-widest text-neutral-500 uppercase">
              {text.eyebrow}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-display">
              {text.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-neutral-400">
              {text.subtitle}
            </p>
            <div className="mt-10 flex items-center justify-center">
              <a
                href={`mailto:${text.email}`}
                className="group relative inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:bg-neutral-200 hover:scale-105"
              >
                <span>{text.cta}</span>
                <svg 
                  className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
