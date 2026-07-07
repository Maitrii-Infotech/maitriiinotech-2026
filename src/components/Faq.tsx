"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqProps {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
  theme?: {
    eyebrowText?: string;  // Tailwind color class, e.g., "text-(--ff-blue)"
    eyebrowBg?: string;    // Tailwind bg class, e.g., "bg-(--ff-blue-tint)"
    titleText?: string;    // Tailwind text class, e.g., "text-(--ff-navy)"
    questionText?: string; // Tailwind text class, e.g., "text-(--ff-navy)"
    answerText?: string;   // Tailwind text class, e.g., "text-(--ff-slate)"
    border?: string;       // Tailwind border class, e.g., "border-black/5"
    accentHover?: string;  // Tailwind hover color class, e.g., "hover:text-(--ff-blue)"
  };
}

export default function Faq({
  items,
  title = "Frequently Asked Questions",
  subtitle = "Have questions? We have answers. Find clarity on the details below.",
  theme = {
    eyebrowText: "text-maitrii-red",
    eyebrowBg: "bg-maitrii-red/10",
    titleText: "text-maitrii-navy",
    questionText: "text-maitrii-navy",
    answerText: "text-maitrii-navy/80",
    border: "border-black/5",
    accentHover: "hover:text-maitrii-red",
  },
}: FaqProps) {
  const [openId, setOpenId] = useState<number | null>(items[0]?.id ?? null);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <span className={`mn inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold border ${theme.border} ${theme.eyebrowBg} ${theme.eyebrowText}`}>
            FAQ
          </span>
          <h2 className={`mt-5 font-rader text-3xl font-bold md:text-4xl ${theme.titleText}`}>
            {title}
          </h2>
          <p className={`mt-4 font-narrow text-base opacity-85 max-w-xl mx-auto ${theme.answerText}`}>
            {subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border ${theme.border} transition-colors ${
                  isOpen ? theme.eyebrowBg : ""
                }`}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className={`flex w-full items-center justify-between gap-4 text-left font-rader text-lg font-semibold p-5 md:p-6 ${theme.questionText}`}
                >
                  <span>{item.question}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${theme.border} ${theme.eyebrowText} transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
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
                    <p className={`font-narrow text-base leading-relaxed px-5 pb-5 md:px-6 md:pb-6 ${theme.answerText}`}>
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
