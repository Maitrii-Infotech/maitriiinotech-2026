"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  quote: string;
}

export interface ProductTestimonialsProps {
  items: TestimonialItem[];
  title?: string;
  subtitle?: string;
  theme?: {
    eyebrowText?: string;  // e.g. "text-(--ff-blue)"
    eyebrowBg?: string;    // e.g. "bg-(--ff-blue-tint)"
    titleText?: string;    // e.g. "text-(--ff-navy)"
    cardBg?: string;       // e.g. "bg-white"
    cardBorder?: string;   // e.g. "border-black/5"
    nameText?: string;     // e.g. "text-(--ff-navy)"
    roleText?: string;     // e.g. "text-(--ff-slate)"
    quoteText?: string;    // e.g. "text-(--ff-navy)/90"
  };
}

export default function ProductTestimonials({
  items,
  title = "Loved by Lending Leaders",
  subtitle = "See how operations, credit, and management teams scale their business with us.",
  theme = {
    eyebrowText: "text-maitrii-red",
    eyebrowBg: "bg-maitrii-red/10",
    titleText: "text-maitrii-navy",
    cardBg: "bg-white",
    cardBorder: "border-black/5",
    nameText: "text-maitrii-navy",
    roleText: "text-maitrii-navy/60",
    quoteText: "text-maitrii-navy/90",
  },
}: ProductTestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const goTo = (idx: number) => setCurrentIndex(idx);

  // Auto-advance the carousel; pauses on hover/focus and respects reduced motion.
  useEffect(() => {
    if (items.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, items.length, currentIndex]);

  return (
    <section className="px-6 py-20 md:px-12 md:py-28 bg-transparent">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <span className={`mn inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold border ${theme.cardBorder} ${theme.eyebrowBg} ${theme.eyebrowText}`}>
            Testimonials
          </span>
          <h2 className={`mt-5 font-rader text-3xl font-bold md:text-4xl ${theme.titleText}`}>
            {title}
          </h2>
          <p className="mt-4 font-narrow text-base opacity-75 max-w-xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative flex items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className={`absolute left-0 md:-left-14 z-10 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border bg-white shadow-sm transition-transform hover:scale-105 active:scale-95 ${theme.cardBorder} text-slate-700 hover:text-slate-900`}
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
          </button>

          {/* Testimonial Active Card */}
          <div className="w-full overflow-hidden px-14 md:px-4">
            <div
              key={currentIndex}
              className={`ff-card p-8 md:p-12 min-h-[220px] flex flex-col justify-between animate-fade-up ${theme.cardBg} border ${theme.cardBorder}`}
            >
              <blockquote className={`font-narrow text-lg md:text-xl leading-relaxed mb-8 italic ${theme.quoteText}`}>
                &ldquo;{items[currentIndex].quote}&rdquo;
              </blockquote>
              <div>
                <cite className={`not-italic font-rader text-base md:text-lg font-bold block ${theme.nameText}`}>
                  {items[currentIndex].name}
                </cite>
                <span className={`font-narrow text-sm md:text-base ${theme.roleText}`}>
                  {items[currentIndex].role}
                </span>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className={`absolute right-0 md:-right-14 z-10 flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full border bg-white shadow-sm transition-transform hover:scale-105 active:scale-95 ${theme.cardBorder} text-slate-700 hover:text-slate-900`}
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </div>

        {/* Indicators Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? `${theme.eyebrowText?.replace("text-", "bg-")} w-6`
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
