import type { Metadata } from "next";
import {Syne, JetBrains_Mono} from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "700","800"],
  variable:'--font-display',
  display: "swap",
});


const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500","600"],
  variable:'--font-mono',
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Developer Portfolio - ML & LLM Engineer",
  description: "Portfolio of an AI/ML Engineer specializing in LLMs, RAG systems and production AI deployment.",
  keywords:["AI", "Machine Learning","LLM", "RAG", "AI Deployment", "AI Engineer Portfolio", "Developer Portfolio", "AI Projects", "AI Skills", "AI Experience", "RAG Systems"],
  authors:[{name: "Peguy Rusty Kana Donwoung"}],
  openGraph:{
    title: "AI Developer Portfolio - ML & LLM Engineer",
    description: "Portfolio of an AI/ML Engineer specializing in LLMs, RAG systems and production AI deployment.",
    url: "https://portfolio-ai.vercel.app",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
