import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/lib/data/site";
import { iconFor } from "@/components/layout/Footer";
import { Pill } from "./ui";

const title = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href);

/**
 * Version 2 footer on espresso: a closing band (headline and the E-Coupon pill),
 * then the logo with visit details, the link columns, social icons, the gift
 * card line, copyright and credit.
 */
export function FooterV2({ settings }: { settings: SiteSettings }) {
  const f = settings.footer;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.legalName}, ${f.address}`)}`;
  return (
    <footer className="bg-espresso font-text text-ivory">
      <div className="mx-auto max-w-[1440px] px-[20px] md:px-[40px]">
        {/* Closing band */}
        <div className="border-b border-ivory/10 py-[64px] md:flex md:items-end md:justify-between md:gap-[40px] md:py-[90px]">
          <div>
            <p className="font-text text-[11px] font-semibold tracking-[0.24em] text-gold-soft uppercase">{settings.legalName} · Niles, IL</p>
            <p className="mt-[18px] max-w-[760px] font-display text-[40px] leading-[1.05] font-normal md:text-[56px] lg:text-[64px]">{f.closingLine}</p>
          </div>
          <div className="mt-[28px] flex shrink-0 flex-wrap gap-[12px] md:mt-0">
            <Pill href={settings.header.button.href}>{settings.header.button.label}</Pill>
            <Pill href="/first-time-guide/" variant="outline-light">
              First-Time Guide
            </Pill>
          </div>
        </div>

        {/* Details and links */}
        <div className="grid grid-cols-2 gap-x-[24px] gap-y-[44px] py-[56px] md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-[72px]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" aria-label="King Spa & Sauna home" className="block w-[150px]">
              <Image src={settings.logo.src} alt={settings.logo.alt} width={settings.logo.width} height={settings.logo.height} sizes="150px" loading="lazy" className="h-auto w-full" />
            </Link>
            <address className="mt-[28px] space-y-[6px] text-[15px] leading-[1.6] text-ivory/75 not-italic">
              <a href={mapsLink} target="_blank" rel="noopener" className="block transition-colors hover:text-gold-soft">
                {f.address}
              </a>
              <span className="block">{f.hours}</span>
              <a href={settings.phoneHref} className="block transition-colors hover:text-gold-soft">
                {settings.phoneDisplay}
              </a>
              <a href={`mailto:${settings.email}`} className="block transition-colors hover:text-gold-soft">
                {settings.email}
              </a>
            </address>
            <ul className="mt-[26px] flex gap-[10px]">
              {f.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={s.label.replace(/-square$/i, "")} className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition-colors duration-300 hover:border-gold-soft hover:bg-gold-soft hover:text-espresso">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      {iconFor(s.label)}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {f.columns.map((col) => (
            <div key={col.heading}>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-soft uppercase">{title(col.heading)}</p>
              <ul className="mt-[20px] space-y-[12px] text-[15px] text-ivory/75">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {isExternal(l.href) ? (
                      <a href={l.href} className="transition-colors hover:text-ivory">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} prefetch={false} className="transition-colors hover:text-ivory">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom line */}
        <div className="flex flex-col gap-[10px] border-t border-ivory/10 py-[28px] text-[13px] leading-[1.6] text-ivory/55 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-ivory/80">{f.giftCardNote}</p>
            <p className="whitespace-pre-line">{f.copyright.replace(/\n/, " · ")}</p>
          </div>
          <p>
            {title(f.creditLabel)}{" "}
            <a href={f.credit.href} target="_blank" rel="noopener" className="text-ivory/80 transition-colors hover:text-gold-soft">
              {f.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
