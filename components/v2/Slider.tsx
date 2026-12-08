"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {dir === "next" ? <path d="M2 8h11M9 4l4 4-4 4" /> : <path d="M14 8H3M7 4L3 8l4 4" />}
  </svg>
);

/**
 * Horizontal slider: a scroll-snap track (swipe or drag-scroll on touch, arrows
 * and keyboard everywhere) with a "01 / 09" counter. Slides set their own width.
 */
export function Slider({ children, label, dark = false, controlsClassName = "", trackClassName = "" }: { children: ReactNode; label: string; dark?: boolean; controlsClassName?: string; trackClassName?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slides = [...el.children] as HTMLElement[];
    const left = el.scrollLeft + 1;
    let i = 0;
    slides.forEach((s, n) => {
      if (s.offsetLeft - slides[0].offsetLeft <= left) i = n;
    });
    setIndex(i);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (d: number) => {
    const el = track.current;
    if (!el) return;
    const slides = [...el.children] as HTMLElement[];
    const target = slides[Math.max(0, Math.min(count - 1, index + d))];
    if (target) el.scrollTo({ left: target.offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
  };

  const btn = `flex h-[46px] w-[46px] items-center justify-center rounded-full border transition-colors duration-300 disabled:opacity-30 ${
    dark ? "border-ivory/30 text-ivory hover:bg-ivory hover:text-ink" : "border-ink/20 text-ink hover:bg-ink hover:text-ivory"
  }`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className={`v2-track flex snap-x snap-mandatory gap-[20px] overflow-x-auto scroll-smooth outline-none ${trackClassName}`}
      >
        {children}
      </div>
      <div className={`mt-[28px] flex items-center gap-[14px] ${controlsClassName}`}>
        <button type="button" className={btn} onClick={() => go(-1)} disabled={atStart} aria-label="Previous">
          <Arrow dir="prev" />
        </button>
        <span className={`min-w-[64px] text-center font-text text-[12px] tracking-[0.2em] ${dark ? "text-ivory/70" : "text-muted"}`}>
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button type="button" className={btn} onClick={() => go(1)} disabled={atEnd} aria-label="Next">
          <Arrow dir="next" />
        </button>
      </div>
    </div>
  );
}
