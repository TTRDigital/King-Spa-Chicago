"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { SiteSettings } from "@/lib/data/site";

type Menu = SiteSettings["header"]["menu"];
type Props = { menu: Menu; button: { label: string; href: string }; phone: { label: string; href: string } };

const isExternal = (href: string) => /^https?:\/\//.test(href);
/** Menu labels arrive as on the old site ("sauna rooms", "rewards"); shown in title case. */
const title = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

function NavLink({ href, className, children, onClick }: { href: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  if (href === "#") return <span className={className}>{children}</span>;
  if (isExternal(href)) return <a href={href} className={className}>{children}</a>;
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

const Chevron = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 10 6" width="9" height="6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className={className}>
    <path d="M1 1l4 4 4-4" />
  </svg>
);

/**
 * Version 2 header: a slim ivory bar that stays at the top (it gains a soft
 * shadow once the page scrolls), the logo in maroon, the menu centred with
 * dropdowns, the phone number and a gold E-Coupon pill. Below 1025px: a
 * full-screen espresso menu with large serif links.
 */
export function HeaderV2({ menu, button, phone }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const active = (item: Menu[number]) => item.href === path || item.children.some((c) => c.href === path);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-[99] isolate border-b transition-shadow duration-300 ${scrolled ? "border-ink/10 shadow-[0_10px_30px_-18px_rgba(36,21,19,0.35)]" : "border-transparent"}`}>
      {/* The frosted background is its own layer: a backdrop-filter on the header itself would make it the
          containing block of the fixed phone menu and squeeze that menu into the header's height. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ivory/92 backdrop-blur-md" />
      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-[24px] px-[20px] md:px-[40px] lg:h-[88px]">
        <Link href="/" aria-label="King Spa & Sauna home" className="shrink-0">
          <span aria-hidden="true" className="v2-logo block h-[46px] w-[114px] bg-maroon lg:h-[52px] lg:w-[129px]" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[34px] font-text text-[12px] font-semibold tracking-[0.18em] text-ink uppercase xl:gap-[42px]">
            {menu.map((item) => (
              <li key={item.label} className="group relative">
                <NavLink
                  href={item.href}
                  className={`relative flex items-center gap-[8px] py-[30px] transition-colors hover:text-gold ${active(item) ? "text-gold" : ""} after:absolute after:bottom-[22px] after:left-0 after:h-px after:w-full after:origin-left after:bg-gold after:transition-transform after:duration-300 ${active(item) ? "after:scale-x-100" : "after:scale-x-0 group-hover:after:scale-x-100"}`}
                >
                  {item.label}
                  {item.children.length ? <Chevron /> : null}
                </NavLink>
                {item.children.length ? (
                  <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-[2px] opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="min-w-[220px] rounded-[18px] border border-ink/10 bg-ivory p-[10px] shadow-[0_24px_50px_-20px_rgba(36,21,19,0.35)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <NavLink href={c.href} className={`block rounded-[12px] px-[16px] py-[11px] font-text text-[14px] font-medium tracking-normal normal-case transition-colors hover:bg-linen ${c.href === path ? "text-gold" : "text-ink"}`}>
                            {c.label}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-[18px]">
          <a href={phone.href} className="hidden font-text text-[13px] font-medium tracking-[0.06em] text-ink transition-colors hover:text-gold xl:inline">
            {phone.label}
          </a>
          <Link href={button.href} className="hidden h-[44px] items-center rounded-full bg-gold px-[24px] font-text text-[11px] font-semibold tracking-[0.22em] text-ivory uppercase transition-colors duration-300 hover:bg-ink sm:inline-flex">
            {button.label}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="v2-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 6h16M2 10h16M2 14h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Phone and tablet menu */}
      <div id="v2-menu" hidden={!open} className="fixed inset-x-0 top-[78px] bottom-0 overflow-y-auto bg-espresso text-ivory lg:hidden">
        <nav aria-label="Phone menu" className="px-[24px] pt-[28px] pb-[40px] md:px-[40px]">
          <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
            {menu.map((item, i) => (
              <li key={item.label}>
                <div className="flex items-center justify-between">
                  {item.children.length ? (
                    <button type="button" aria-expanded={sub === i} onClick={() => setSub(sub === i ? null : i)} className="flex w-full items-center justify-between py-[18px] text-left font-display text-[30px] leading-[1.1]">
                      {title(item.label)}
                      <Chevron className={`h-[10px] w-[16px] text-gold-soft transition-transform ${sub === i ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <NavLink href={item.href} onClick={() => setOpen(false)} className={`block w-full py-[18px] font-display text-[30px] leading-[1.1] ${active(item) ? "text-gold-soft" : ""}`}>
                      {title(item.label)}
                    </NavLink>
                  )}
                </div>
                {item.children.length && sub === i ? (
                  <ul className="pb-[16px]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <NavLink href={c.href} onClick={() => setOpen(false)} className={`block py-[10px] pl-[4px] font-text text-[16px] ${c.href === path ? "text-gold-soft" : "text-ivory/80"}`}>
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-[32px] flex flex-col gap-[14px]">
            <Link href={button.href} onClick={() => setOpen(false)} className="inline-flex h-[52px] items-center justify-center rounded-full bg-gold font-text text-[12px] font-semibold tracking-[0.22em] uppercase">
              {button.label}
            </Link>
            <a href={phone.href} className="inline-flex h-[52px] items-center justify-center rounded-full border border-ivory/30 font-text text-[14px] tracking-[0.08em]">
              {phone.label}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
