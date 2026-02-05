"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale } from "./content";
import { getCopy } from "./content";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { FeatureGrid } from "./components/FeatureGrid";
import { ChatSection } from "./components/ChatSection";
import { ContactSection } from "./components/ContactSection";
import { Aurora } from "./components/Aurora";
import { FloatingNav } from "./components/FloatingNav";

const STORAGE_KEY = "arah.ai:locale";


function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "id";
}

export default function Page() {
  const [locale, setLocale] = useState<Locale>("id");
  const copy = useMemo(() => getCopy(locale), [locale]);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLocale(stored)) setLocale(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const tagline = locale === "id" ? "AI Agent untuk Mahasiswa" : "AI Agent for Students";
  const ctaText = locale === "id" ? "Mulai Sekarang" : "Get Started";
  const footerNote = locale === "id" 
    ? "AI Agent untuk mahasiswa. Karena sistem kampus ga selalu bisa diandalkan." 
    : "AI Agent for students. Because university systems aren't always reliable.";

  return (
    <main className="relative min-h-screen">
      <div className="fixed inset-0 z-0">
        <Aurora
          colorStops={["#000000", "#3A29FF", "#B19EEF"]}
          blend={1.2}
          amplitude={1.2}
          speed={0.3}
        />
      </div>
      <div className="relative z-10">
        
        <FloatingNav locale={locale} setLocale={setLocale} />

        <Hero
          locale={locale}
          onPrimaryAction={() => scrollToId("chat")}
          onSecondaryAction={() => scrollToId("modules")}
        />

        <div id="how">
          <HowItWorks locale={locale} />
        </div>

        <div id="modules">
          <FeatureGrid locale={locale} />
        </div>

        <div id="chat">
          <ChatSection locale={locale} />
        </div>

        <ContactSection locale={locale} />

        <footer className="relative border-t border-white/10">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
          <div className="container-px mx-auto max-w-7xl py-12 px-6 relative">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <img
                    src="/logo.svg"
                    alt="arah.ai"
                    className="h-8 w-auto invert"
                    width={36}
                    height={36}
                  />
                  <div className="text-base font-medium tracking-tight text-white">
                    {copy.nav.brand}
                  </div>
                </div>
                <div className="mt-2 text-sm text-neutral-400">
                  {footerNote}
                </div>
              </div>
              <div className="text-xs text-neutral-500 font-mono">© {new Date().getFullYear()} arah.ai</div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}