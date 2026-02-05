import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono"
});

export const metadata: Metadata = {
  title: "arah.ai — Academic Strategy, Navigated",
  description:
    "Autonomous AI Academic Agent integrated with SIAKAD to automate study planning and prevent academic risks."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen text-[16px] leading-relaxed text-white antialiased sm:text-[17px] font-sans">
        {children}
      </body>
    </html>
  );
}
