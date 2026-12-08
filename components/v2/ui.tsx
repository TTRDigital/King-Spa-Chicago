import Link from "next/link";
import type { ReactNode } from "react";

/** Small spaced capitals after a thin gold rule: "— THE SAUNAS". */
export function Eyebrow({ children, light = false, center = false }: { children: ReactNode; light?: boolean; center?: boolean }) {
  return (
    <p className={`flex items-center gap-[14px] font-text text-[11px] leading-none font-semibold tracking-[0.24em] uppercase ${light ? "text-gold-soft" : "text-gold"} ${center ? "justify-center" : ""}`}>
      <span aria-hidden="true" className={`h-px w-[36px] ${light ? "bg-gold-soft/70" : "bg-gold/60"}`} />
      {children}
      {center ? <span aria-hidden="true" className={`h-px w-[36px] ${light ? "bg-gold-soft/70" : "bg-gold/60"}`} /> : null}
    </p>
  );
}

const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href);

/** Rounded pill link: gold (default), dark, or outline (on light or dark grounds). */
export function Pill({ href, children, variant = "gold", className = "" }: { href: string; children: ReactNode; variant?: "gold" | "dark" | "outline" | "outline-light"; className?: string }) {
  const styles = {
    gold: "bg-gold text-ivory hover:bg-ink",
    dark: "bg-ink text-ivory hover:bg-gold",
    outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
    "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
  }[variant];
  const cls = `inline-flex h-[48px] items-center justify-center gap-[10px] rounded-full px-[28px] font-text text-[12px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${styles} ${className}`;
  const arrow = (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
  if (isExternal(href))
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
        {arrow}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}

/** Splits "Classic Body Scrub (40 min)" or "Aroma Gold Body Scrub (80 min – Scrub + Oil Treatment)" into name, duration and note. */
export function splitTreatment(label: string) {
  const m = label.match(/^(.*?)\s*\((\d+\s*min)(?:\s*[–-]\s*(.*))?\)\s*$/);
  if (!m) return { name: label, duration: "", note: "" };
  return { name: m[1], duration: m[2], note: m[3] ?? "" };
}
