"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [active, setActive] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevKey = useRef("");

  // Complete progress when route actually changes
  useEffect(() => {
    const key = `${pathname}?${searchParams.toString()}`;
    if (prevKey.current && prevKey.current !== key) {
      setActive(false);
      setDone(true);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
      doneTimerRef.current = setTimeout(() => setDone(false), 350);
    }
    prevKey.current = key;
  }, [pathname, searchParams]);

  // Start progress on internal link clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const current = `${window.location.pathname}${window.location.search}`;
      const next = `${url.pathname}${url.search}`;
      if (current === next) return;

      if (timerRef.current) clearTimeout(timerRef.current);
      // Small delay so instant navigations don't flash the bar
      timerRef.current = setTimeout(() => {
        setDone(false);
        setActive(true);
      }, 120);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
    };
  }, []);

  if (!active && !done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-0.5"
    >
      <div
        className="h-full bg-deep-rose-gold shadow-[0_0_10px_rgba(168,121,88,0.7)] transition-transform duration-300 ease-out origin-left"
        style={{
          transform: done ? "scaleX(1)" : active ? "scaleX(0.7)" : "scaleX(0)",
          opacity: done ? 0 : 1,
          transitionProperty: "transform, opacity",
          transitionDuration: done ? "300ms" : "8s",
          transitionTimingFunction: done ? "ease-out" : "cubic-bezier(0.1, 0.4, 0.2, 1)",
        }}
      />
    </div>
  );
}