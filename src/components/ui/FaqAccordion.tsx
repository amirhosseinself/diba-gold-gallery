"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDownIcon } from "@/components/ui/icons";
import type { FaqItem } from "@/features/content/faq";

export function FaqAccordion({
  items,
  defaultOpen = 0,
  className = "",
}: {
  items: FaqItem[];
  defaultOpen?: number | null;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border bg-surface transition-colors duration-200 ${
              open ? "border-accent/70 shadow-sm" : "border-border hover:border-accent/50"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-medium text-text-primary transition-colors duration-200 hover:text-deep-rose-gold"
              >
                <span>{item.q}</span>
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    open
                      ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
                      : "border-border text-text-secondary"
                  }`}
                  aria-hidden="true"
                >
                  <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
                    className="inline-flex"
                  >
                    <ChevronDownIcon className="h-4 w-4" />
                  </motion.span>
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={false}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-border/70 px-5 pb-5 pt-4 text-sm leading-7 text-text-secondary">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
