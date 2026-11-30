"use client";

import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { startTransition, useState } from "react";

import { testimonialItems } from "@/lib/site-data";
import { ICONS } from "@/lib/constants";

export function TestimonialsCarousel() {
  const t = useTranslations("Common.testimonials");
  const copy = (["0", "1", "2", "3", "4", "5", "6", "7", "8"] as const).map(
    (key) => ({
      name: t(`items.${key}.name`),
      role: t(`items.${key}.role`),
      quote: t(`items.${key}.quote`),
    }),
  );
  const [activeIndex, setActiveIndex] = useState(4);
  const reduceMotion = useReducedMotion();
  const visibleIndexes = [
    activeIndex,
    (activeIndex + 1) % testimonialItems.length,
  ];

  function select(index: number) {
    startTransition(() => setActiveIndex(index));
  }

  function move(direction: -1 | 1) {
    select(
      (activeIndex + direction + testimonialItems.length) %
        testimonialItems.length,
    );
  }

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {testimonialItems.map((item, index) => {
          const selected = index === activeIndex;
          const testimonial = copy[index];
          const name = testimonial?.name ?? "";

          return (
            <m.button
              key={item.id}
              type="button"
              aria-label={t("select", { name })}
              aria-pressed={selected}
              onClick={() => select(index)}
              animate={{ scale: selected && !reduceMotion ? 1.16 : 1, opacity: selected ? 1 : 0.62 }}
              whileHover={reduceMotion ? undefined : { scale: selected ? 1.16 : 1.08, opacity: 1 }}
              whileTap={reduceMotion ? undefined : { scale: 0.94 }}
              className="grid size-12 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Image
                src={item.image}
                alt=""
                width={48}
                height={48}
                className={`size-12 rounded-full object-cover ring-2 transition-colors ${
                  selected
                    ? "ring-accent shadow-[0_0_24px_rgba(198,255,61,0.35)]"
                    : "ring-border"
                }`}
              />
            </m.button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        className="mx-auto mt-10 grid max-w-5xl gap-5 lg:grid-cols-2"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleIndexes.map((index, position) => (
          <m.article
            key={testimonialItems[index]?.id}
            layout
            initial={reduceMotion ? false : { opacity: 0, x: position === 0 ? -24 : 24, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.38 }}
            className="relative min-h-64 overflow-hidden border border-border bg-surface/80 p-7 shadow-card sm:p-9"
          >
            <span aria-hidden="true" className="absolute -right-1 top-1 font-display text-8xl leading-none text-accent/5">“</span>
            <div className="flex items-start justify-between gap-5">
              <div>
                <h3 className="font-display text-xl text-foreground">
                  {copy[index]?.name}
                </h3>
                <p className="mt-1 font-sans text-xs text-muted">
                  {copy[index]?.role}
                </p>
              </div>
              <span className="font-sans text-xs text-muted">{t("recent")}</span>
            </div>
            <div className="mt-5 flex items-center gap-1" aria-label={t("rating")}>
              {Array.from({ length: 5 }, (_, starIndex) => (
                <Image
                  key={starIndex}
                  src={ICONS.ratingStar}
                  alt=""
                  width={20}
                  height={19}
                  className="h-auto w-4"
                />
              ))}
              <span className="ml-2 font-sans text-sm text-muted">5.0</span>
            </div>
            <p className="mt-6 font-sans text-body leading-7 text-muted">
              {copy[index]?.quote}
            </p>
          </m.article>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <m.button
          type="button"
          aria-label={t("previous")}
          onClick={() => move(-1)}
          whileHover={reduceMotion ? undefined : { x: -3 }}
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          className="grid size-11 place-items-center rounded-pill border border-border text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            <path
              d="m15 6-6 6 6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </m.button>
        <m.button
          type="button"
          aria-label={t("next")}
          onClick={() => move(1)}
          whileHover={reduceMotion ? undefined : { x: 3 }}
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          className="grid size-11 place-items-center rounded-pill bg-accent text-background transition-transform hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none">
            <path
              d="m9 6 6 6-6 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </m.button>
      </div>
    </div>
  );
}
