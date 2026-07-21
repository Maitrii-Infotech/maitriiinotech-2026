"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

export interface FaqTheme {
  eyebrowText?: string;
  eyebrowBg?: string;
  titleText?: string;
  questionText?: string;
  answerText?: string;
  border?: string;
  accentHover?: string;
}

export interface FaqProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
  theme?: FaqTheme;
}

export const DEFAULT_HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 1,
    question: "What services does Maitrii Infotech provide?",
    answer:
      "We build end-to-end web & mobile applications, custom SaaS platforms, AI & Machine Learning systems (YOLOv8, RAG pipelines, LLM orchestration), logistics TMS, and automated business workflows.",
    category: "General",
  },
  {
    id: 2,
    question: "How long does a typical software project take to build?",
    answer:
      "MVPs and custom SaaS products typically launch in 4 to 8 weeks. Larger multi-tenant platforms or custom ML pipelines take 8 to 16 weeks, delivered with weekly transparent sprint demos.",
    category: "Timeline",
  },
  {
    id: 3,
    question: "Do I retain 100% ownership of the source code and IP?",
    answer:
      "Yes, absolutely. Upon completion, full source code ownership, repository access, deployment credentials, and IP rights belong 100% to your company with no lock-in.",
    category: "Legal & IP",
  },
  {
    id: 4,
    question: "Can you integrate AI into our existing software systems?",
    answer:
      "Yes. We specialize in retrofitting existing platforms with AI capabilities — including WhatsApp RAG bots, document processing pipelines, OCR, computer vision, and custom LLM agents via clean REST/GraphQL APIs.",
    category: "AI & ML",
  },
  {
    id: 5,
    question: "What post-launch support and maintenance do you offer?",
    answer:
      "Every project includes 30 to 90 days of dedicated post-launch support, monitoring, and bug fixes. We also offer flexible SLA-backed maintenance retainers to support long-term growth.",
    category: "Support",
  },
  {
    id: 6,
    question: "How do we start a project with Maitrii Infotech?",
    answer:
      "Click 'Free Consult' or fill out our Contact form. We'll set up a 30-minute technical discovery call to review your goals, scope the architecture, and send a clear proposal.",
    category: "General",
  },
];

export default function Faq({
  items = DEFAULT_HOMEPAGE_FAQS,
  title = "Frequently Asked Questions",
  subtitle = "Everything you need to know about partnering with Maitrii Infotech.",
  eyebrow = "( FAQ )",
  className = "",
}: FaqProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className={`w-full bg-bg py-20 lg:py-28 px-6 md:px-12 ${className}`} id="faq">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="mn text-xs font-mono text-maitrii-red tracking-wider uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-rader text-3xl font-bold tracking-tight text-maitrii-navy sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 font-narrow text-base sm:text-lg text-maitrii-navy/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`group rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-maitrii-red/40 bg-maitrii-navy/[0.02] shadow-sm"
                    : "border-maitrii-navy/10 bg-bg2 hover:border-maitrii-navy/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left font-rader text-lg sm:text-xl font-semibold text-maitrii-navy transition-colors"
                >
                  <span className="group-hover:text-maitrii-red transition-colors duration-200">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-maitrii-navy/15 bg-white text-maitrii-navy transition-all duration-300 group-hover:border-maitrii-red group-hover:text-maitrii-red ${
                      isOpen ? "rotate-180 bg-maitrii-red! border-maitrii-red! text-white!" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-narrow text-base sm:text-lg leading-relaxed text-maitrii-navy/75 px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
