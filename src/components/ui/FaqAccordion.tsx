"use client";

import { useId, useState } from "react";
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
                  <span
                    className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      open ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!open}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-border/70 px-5 pb-5 pt-4 text-sm leading-7 text-text-secondary">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
