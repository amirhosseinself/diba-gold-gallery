"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDownIcon } from "@/components/ui/icons";

type AccordionItem = {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  defaultOpen?: boolean;
};

export function ProductInfoAccordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items.find((i) => i.defaultOpen)?.id ?? null);
  const reduceMotion = useReducedMotion();
  const baseId = useId();

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const contentId = `${baseId}-${item.id}-content`;
        const buttonId = `${baseId}-${item.id}-button`;

        return (
          <section
            key={item.id}
            className={`overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 ${
              isOpen ? "border-accent/60 shadow-[0_10px_30px_-24px_rgba(64,84,84,0.35)]" : "border-border"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                className="flex min-h-14 w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-start text-sm font-semibold text-text-primary transition-colors duration-200 hover:text-deep-rose-gold sm:px-5"
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span>{item.title}</span>
                  {item.subtitle ? (
                    <span className="type-caption font-normal text-text-secondary">{item.subtitle}</span>
                  ) : null}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "rotate-180 border-deep-rose-gold bg-deep-rose-gold text-on-dark"
                      : "border-border text-text-secondary"
                  }`}
                >
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <motion.div
              id={contentId}
              role="region"
              aria-labelledby={buttonId}
              initial={false}
              animate={reduceMotion ? { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 } : { height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-border/70 px-4 pb-4 pt-3 sm:px-5">
                {item.content}
              </div>
            </motion.div>
          </section>
        );
      })}
    </div>
  );
}
