import Image from "next/image";
import type { pricingPage } from "@/lib/data/pages/pricing";
import type { Img } from "@/lib/types";
import { Eyebrow, Pill, splitTreatment } from "./ui";
import { Reveal } from "./Reveal";

type Data = typeof pricingPage;
type Table = Data["admission"]["tables"][number];

const plain = (s: string) => s.replace(/[:\s​]+$/, "");

/** One menu card: a heading (when the table has one) and its rows as name · duration ........ price. */
function Menu({ table }: { table: Table }) {
  return (
    <div className="rounded-[22px] border border-ink/10 bg-ivory p-[22px] md:p-[32px]">
      {table.heading ? <h3 className="mb-[8px] font-display text-[28px] leading-[1.1] md:text-[32px]">{table.heading}</h3> : null}
      <ul>
        {table.rows.map((r, i) => {
          const t = splitTreatment(r.label);
          return (
            <li key={i} className="flex items-baseline gap-[14px] border-b border-ink/10 py-[16px] last:border-b-0 last:pb-0 first:pt-[8px]">
              <div className="min-w-0">
                <p className="text-[16px] leading-[23px] font-medium text-ink md:text-[17px]">{t.name}</p>
                {t.duration || t.note ? (
                  <p className="mt-[4px] text-[13px] leading-[19px] text-muted">
                    {t.duration ? <span className="tracking-[0.08em] text-gold uppercase">{t.duration}</span> : null}
                    {t.duration && t.note ? " · " : null}
                    {t.note}
                  </p>
                ) : null}
              </div>
              <span aria-hidden="true" className="mb-[6px] min-w-[24px] grow border-b border-dotted border-ink/25" />
              <span className="font-display text-[28px] leading-none text-ink md:text-[32px]">{r.price}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MenuSection({ id, n, section, image, tint }: { id: string; n: number; section: { heading: string; subheading: string; text: string; tables: Table[] }; image: Img; tint: boolean }) {
  return (
    <section id={id} className={`scroll-mt-[150px] ${tint ? "bg-linen" : ""}`}>
      <div className="mx-auto grid max-w-[1320px] gap-[36px] px-[20px] py-[80px] md:px-[40px] md:py-[110px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[80px]">
        <Reveal className="lg:sticky lg:top-[170px] lg:self-start">
          <Eyebrow>
            {String(n).padStart(2, "0")} · {plain(section.subheading)}
          </Eyebrow>
          <h2 className="mt-[20px] font-display text-[40px] leading-[1.04] font-normal md:text-[54px]">{plain(section.heading)}</h2>
          <p className="mt-[20px] text-[16px] leading-[27px] text-muted">{section.text}</p>
          <div className="relative mt-[30px] aspect-[16/10] overflow-hidden rounded-[22px]">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-[18px] lg:pt-[40px]">
          {section.tables.map((t, i) => (
            <Menu key={i} table={t} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Pricing (/pricing/), version 2: the same prices and words, as a calm menu with a jump bar. */
export function PricingV2({ data }: { data: Data }) {
  const { v2, banner, admission, bodyScrub, massage, footChair, facial, vSteam, giftCards } = data;
  const [fee, ...extras] = admission.tables[0].rows;
  const sections = [
    { id: "body-scrub", label: "Body Scrub", section: bodyScrub, image: v2.bodyScrubImage },
    { id: "massage", label: "Massage", section: massage, image: v2.massageImage },
    { id: "foot-chair", label: "Foot & Chair", section: footChair, image: v2.footChairImage },
    { id: "facial", label: "Facials", section: facial, image: v2.facialImage },
    { id: "v-steam", label: "V-Steam", section: vSteam, image: v2.vSteamImage },
  ];
  const jump = [{ id: "admission", label: "Admission" }, ...sections, { id: "gift-cards", label: giftCards.heading }];

  return (
    <div className="bg-ivory font-text text-ink">
      {/* Title */}
      <section className="mx-auto max-w-[1320px] px-[20px] pt-[72px] pb-[40px] text-center md:px-[40px] md:pt-[110px] md:pb-[56px]">
        <Reveal>
          <Eyebrow center>
            <span lang="ko">{banner.korean}</span> · {v2.eyebrow}
          </Eyebrow>
          <h1 className="mt-[24px] font-display text-[52px] leading-[0.98] font-normal md:text-[96px]">{banner.title}</h1>
        </Reveal>
      </section>

      {/* Jump bar: sticks under the header. */}
      <nav aria-label="Price menu sections" className="sticky top-[78px] z-30 border-y border-ink/10 bg-ivory/90 backdrop-blur-md lg:top-[88px]">
        <ul className="v2-track mx-auto flex max-w-[1320px] gap-[8px] overflow-x-auto px-[20px] py-[12px] md:justify-center md:px-[40px]">
          {jump.map((j) => (
            <li key={j.id} className="shrink-0">
              <a href={`#${j.id}`} className="inline-flex h-[38px] items-center rounded-full border border-ink/15 px-[18px] text-[12px] font-semibold tracking-[0.16em] whitespace-nowrap text-ink uppercase transition-colors hover:border-gold hover:bg-gold hover:text-ivory">
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Admission */}
      <section id="admission" className="mx-auto max-w-[1320px] scroll-mt-[150px] px-[20px] py-[56px] md:px-[40px] md:py-[80px]">
        <Reveal className="grid overflow-hidden rounded-[28px] bg-espresso text-ivory lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col p-[30px] md:p-[56px]">
            <Eyebrow light>Day pass</Eyebrow>
            <h2 className="mt-[20px] font-display text-[38px] leading-[1.05] font-normal md:text-[52px]">{admission.heading}</h2>
            <p className="mt-[20px] text-[16px] leading-[27px] text-ivory/70">{admission.text}</p>
            <div className="mt-[34px] flex items-end gap-[18px] border-t border-ivory/15 pt-[28px]">
              <span className="font-display text-[88px] leading-[0.8] md:text-[120px]">{fee.price}</span>
              <span className="pb-[6px] text-[12px] font-semibold tracking-[0.22em] text-gold-soft uppercase">{fee.label}</span>
            </div>
            <ul className="mt-[24px] space-y-[8px] text-[15px] leading-[23px] text-ivory/75">
              {extras.map((r) => (
                <li key={r.label} className="flex gap-[12px]">
                  <span aria-hidden="true" className="mt-[11px] h-px w-[14px] shrink-0 bg-gold-soft" />
                  {r.label}
                  {r.price ? ` ${r.price}` : ""}
                </li>
              ))}
            </ul>
            <div className="mt-[34px] flex flex-wrap gap-[12px]">
              <Pill href="/e-coupon/">Get the E-Coupon</Pill>
              <Pill href="/#plan" variant="outline-light">
                {v2.planLabel}
              </Pill>
            </div>
          </div>
          <div className="relative min-h-[300px] max-lg:order-first md:min-h-[420px]">
            <Image src={v2.admissionImage.src} alt={v2.admissionImage.alt} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
          </div>
        </Reveal>
      </section>

      {sections.map((s, i) => (
        <MenuSection key={s.id} id={s.id} n={i + 1} section={s.section} image={s.image} tint={i % 2 === 0} />
      ))}

      {/* Gift cards */}
      <section id="gift-cards" className="mx-auto max-w-[1320px] scroll-mt-[150px] px-[20px] py-[80px] md:px-[40px] md:py-[110px]">
        <Reveal className="mx-auto max-w-[760px] rounded-[28px] border border-gold/40 px-[26px] py-[50px] text-center md:px-[60px] md:py-[64px]">
          <Eyebrow center>Give the day</Eyebrow>
          <h2 className="mt-[20px] font-display text-[40px] leading-[1.04] font-normal md:text-[56px]">{giftCards.heading}</h2>
          <p className="mt-[16px] text-[17px] leading-[28px] text-muted">{giftCards.text}</p>
        </Reveal>
      </section>
    </div>
  );
}
