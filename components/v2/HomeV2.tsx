import Image from "next/image";
import type { homePage } from "@/lib/data/pages/home";
import type { pricingPage } from "@/lib/data/pages/pricing";
import type { eCouponPage } from "@/lib/data/pages/eCoupon";
import { getSettings } from "@/lib/content";
import { faqPageSchema } from "@/lib/schema";
import { Inline } from "@/components/ui/RichText";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reviews } from "@/components/ui/Reviews";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Eyebrow, Pill, splitTreatment } from "./ui";
import { Reveal } from "./Reveal";
import { Slider } from "./Slider";
import { VideoFacade } from "./VideoFacade";
import { PlanYourDay, type PlanCategory } from "./PlanYourDay";

type Pricing = typeof pricingPage;
type Table = Pricing["admission"]["tables"][number];

const price = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;
const two = (n: number) => String(n).padStart(2, "0");

/** Up to four lines of a treatment's price list, for the glass card on the home page. */
function previewRows(tables: Table[]) {
  const headed = tables.filter((t) => t.heading).length > 1;
  return tables
    .flatMap((t) => t.rows.slice(0, headed ? 2 : 4).map((r) => ({ ...splitTreatment(r.label), price: r.price, group: headed ? t.heading.replace(/\s*Body Scrubs?$/i, "") : "" })))
    .slice(0, 4);
}

function planCategories(p: Pricing): PlanCategory[] {
  const rows = (tables: Table[]) => tables.flatMap((t) => t.rows).map((r) => ({ ...splitTreatment(r.label), price: price(r.price) }));
  return [
    ...p.bodyScrub.tables.map((t) => ({ label: t.heading.replace(/’/g, "'"), options: rows([t]) })),
    { label: "Massage", options: rows(p.massage.tables) },
    { label: "Foot & Chair", options: rows(p.footChair.tables) },
    { label: "Facial", options: rows(p.facial.tables) },
    { label: "V-Steam", options: rows(p.vSteam.tables) },
  ].map((c) => ({ label: c.label, options: c.options.map(({ name, duration, price }) => ({ name, duration, price })) }));
}

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M16.37 12.6c-.02-2.23 1.82-3.3 1.9-3.35-1.04-1.52-2.65-1.72-3.22-1.75-1.37-.14-2.68.8-3.37.8-.7 0-1.77-.78-2.9-.76-1.5.02-2.87.87-3.64 2.2-1.55 2.7-.4 6.68 1.11 8.86.74 1.07 1.62 2.27 2.77 2.23 1.11-.04 1.53-.72 2.88-.72 1.34 0 1.72.72 2.9.7 1.2-.02 1.96-1.09 2.69-2.16.85-1.24 1.2-2.44 1.21-2.5-.03-.01-2.32-.89-2.33-3.55zM14.17 6.06c.61-.74 1.02-1.77.91-2.8-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.7-.93 2.7.98.08 1.98-.5 2.59-1.22z" />
  </svg>
);
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M4.2 2.6c-.2.2-.3.5-.3.9v17c0 .4.1.7.3.9l9.5-9.4zm10.6 8.3 2.8-2.8-11-6.3c-.3-.2-.7-.2-1-.1zm0 2.2-9.2 9.2c.3.1.7.1 1-.1l11-6.3zm4.1-4.3-2.9 3.2 2.9 3.2 3-1.7c.9-.5.9-1.4 0-1.9z" />
  </svg>
);

/** Home (/), version 2: the same content and photos, presented as a quiet, photo-led page. */
export async function HomeV2({ data, pricing, eCoupon }: { data: typeof homePage; pricing: Pricing; eCoupon: typeof eCouponPage }) {
  const settings = await getSettings();
  const { v2, hero, intro, sanctuary, treatments, videos, gallery, reviews, location, faq, booking } = data;
  const [saunas, ...spaces] = sanctuary.tabs;
  const treatmentPrices = [pricing.massage.tables, pricing.bodyScrub.tables, pricing.vSteam.tables, pricing.facial.tables];
  const admission = pricing.admission.tables[0].rows;
  const overnight = price(admission.find((r) => /overnight/i.test(r.label))?.label.match(/\$(\d+)/)?.[1] ?? "0");
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`King Spa & Sauna, ${location.address}`)}`;

  return (
    <div className="bg-ivory font-text text-ink">
      <JsonLd data={faqPageSchema(faq.items)} />

      {/* Hero: full-screen photo with a slow settle, the heading over a soft dark gradient, key facts along the bottom. */}
      <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-espresso text-ivory md:min-h-[720px] lg:h-[calc(100svh-88px)] lg:max-h-[960px]">
        <div className="v2-drift absolute inset-0 -z-10">
          <Image src={v2.heroImage.src} alt={v2.heroImage.alt} fill preload sizes="100vw" className="object-cover object-center" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(36_21_19/0.72)_0%,rgb(36_21_19/0.35)_55%,rgb(36_21_19/0.1)_100%),linear-gradient(180deg,rgb(36_21_19/0.2)_0%,rgb(36_21_19/0.3)_45%,rgb(36_21_19/0.9)_100%)]" />
        <div className="mx-auto flex w-full max-w-[1320px] grow flex-col justify-end px-[20px] pt-[120px] pb-[36px] md:px-[40px] md:pb-[48px]">
          <Reveal>
            <Eyebrow light>{v2.heroEyebrow}</Eyebrow>
            <h1 className="mt-[22px] max-w-[900px] font-display text-[50px] leading-[0.98] font-normal tracking-[-0.01em] md:text-[84px] lg:text-[104px]">{hero.heading}</h1>
            <p className="mt-[22px] max-w-[560px] text-[16px] leading-[26px] text-ivory/85 md:text-[18px] md:leading-[29px]">{hero.lines.join(" ")}</p>
            <div className="mt-[30px] flex flex-wrap gap-[12px]">
              <Pill href="/e-coupon/">Get the E-Coupon</Pill>
              <Pill href="/pricing/" variant="outline-light">
                View Pricing
              </Pill>
            </div>
          </Reveal>
          <Reveal delay={200} className="mt-[44px] md:mt-[64px]">
            <dl className="v2-glass grid grid-cols-2 overflow-hidden rounded-[22px] md:grid-cols-4">
              {v2.facts.map((f, i) => (
                <div key={f.label} className={`flex flex-col-reverse gap-[6px] px-[20px] py-[18px] md:px-[28px] md:py-[24px] ${i % 2 ? "border-l border-ivory/12" : ""} ${i > 1 ? "border-t border-ivory/12 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
                  <dt className="text-[11px] font-medium tracking-[0.2em] text-ivory/70 uppercase">{f.label}</dt>
                  <dd className="font-display text-[34px] leading-none md:text-[44px]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Intro: the story beside an arched photo. */}
      <section className="mx-auto grid max-w-[1320px] items-center gap-[48px] px-[20px] py-[88px] md:px-[40px] md:py-[120px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[96px] lg:py-[150px]">
        <Reveal>
          <Eyebrow>Korean spa culture</Eyebrow>
          <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[58px]">{intro.heading}</h2>
          <p className="rich mt-[26px] text-[16px] leading-[28px] text-muted md:text-[17px] md:leading-[30px]">
            <Inline text={intro.text} />
          </p>
          <div className="mt-[34px]">
            <Pill href={intro.button.href} variant="dark">
              {intro.button.label}
            </Pill>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[28px]">
            <Image src={v2.introImage.src} alt={v2.introImage.alt} fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute -bottom-[18px] -left-[18px] -z-0 h-[120px] w-[120px] rounded-full border border-gold/40 max-md:hidden" />
        </Reveal>
      </section>

      {/* The saunas, one card each, in a slider on a dark ground. */}
      <section className="overflow-hidden bg-espresso py-[88px] text-ivory md:py-[120px]">
        <div className="mx-auto max-w-[1320px] px-[20px] md:px-[40px]">
          <Reveal className="grid gap-[24px] lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <Eyebrow light>{saunas.subheading}</Eyebrow>
              <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{sanctuary.heading}</h2>
            </div>
            <p className="text-[16px] leading-[27px] text-ivory/70">{saunas.text}</p>
          </Reveal>
          <div className="mt-[48px] md:mt-[64px]">
            <Slider label={saunas.heading} dark trackClassName="-mx-[20px] px-[20px] scroll-px-[20px] md:-mx-[40px] md:px-[40px] md:scroll-px-[40px]">
              {saunas.items.map((s, i) => (
                <article key={s.title} className="group w-[78vw] max-w-[360px] shrink-0 snap-start sm:w-[330px]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                    <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 640px) 78vw, 360px" className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]" />
                    <span className="absolute top-[16px] left-[16px] rounded-full bg-espresso/55 px-[12px] py-[6px] text-[11px] tracking-[0.2em] text-ivory backdrop-blur-sm">{two(i + 1)}</span>
                  </div>
                  <h3 className="mt-[22px] font-display text-[28px] leading-[1.1]">{s.title}</h3>
                  <p className="mt-[10px] text-[15px] leading-[25px] text-ivory/65">{s.text}</p>
                </article>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Beyond the saunas: bathhouse, relaxation areas and dining as large photo cards. */}
      <section className="mx-auto max-w-[1320px] px-[20px] py-[88px] md:px-[40px] md:py-[120px]">
        <Reveal className="text-center">
          <Eyebrow center>{v2.spacesEyebrow}</Eyebrow>
        </Reveal>
        <div className="mt-[40px] grid gap-[20px] lg:grid-cols-3">
          {spaces.map((t, i) => (
            <Reveal key={t.label} delay={i * 120} className={`group relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[26px] p-[14px] md:min-h-[560px] ${i === 0 ? "lg:row-span-1" : ""}`}>
              <Image src={t.items[0].image.src} alt={t.items[0].image.alt} fill sizes="(max-width: 1024px) 100vw, 420px" className="-z-10 object-cover transition-transform duration-[1.4s] group-hover:scale-[1.05]" />
              <div className="v2-glass rounded-[18px] p-[22px] text-ivory md:p-[26px]">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">{t.subheading}</p>
                <h3 className="mt-[10px] font-display text-[32px] leading-[1.05]">{t.heading}</h3>
                {t.items.length > 1 ? (
                  <ul className="mt-[14px] space-y-[8px] text-[14px] leading-[21px] text-ivory/80">
                    {t.items.map((it) => (
                      <li key={it.title}>
                        <span className="text-ivory">{it.title}</span> · {it.text}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-[12px] text-[14px] leading-[22px] text-ivory/80">{t.text}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signature treatments: one full-width photo panel each, with prices from the pricing page on a glass card. */}
      <section className="bg-linen py-[88px] md:py-[120px]">
        <div className="mx-auto max-w-[1320px] px-[20px] md:px-[40px]">
          <Reveal className="flex flex-col gap-[20px] md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Spa treatments</Eyebrow>
              <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{treatments.heading}</h2>
            </div>
            <Pill href="/pricing/" variant="outline">
              Full Price List
            </Pill>
          </Reveal>
          <div className="mt-[48px] flex flex-col gap-[24px] md:mt-[64px]">
            {treatments.cards.map((c, i) => {
              const img = v2.treatmentImages[i] ?? c.image;
              const rows = previewRows(treatmentPrices[i] ?? []);
              const right = i % 2 === 1;
              return (
                <Reveal key={c.title} className="relative isolate overflow-hidden rounded-[28px] bg-espresso lg:min-h-[600px]">
                  <div className="relative h-[300px] md:h-[420px] lg:absolute lg:inset-0 lg:h-auto">
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1320px) 100vw, 1240px" className="object-cover" />
                    <div aria-hidden="true" className={`absolute inset-0 max-lg:hidden ${right ? "bg-[linear-gradient(270deg,rgb(36_21_19/0.55),transparent_60%)]" : "bg-[linear-gradient(90deg,rgb(36_21_19/0.55),transparent_60%)]"}`} />
                  </div>
                  <div className={`relative p-[14px] lg:absolute lg:top-1/2 lg:w-[460px] lg:-translate-y-1/2 lg:p-0 ${right ? "lg:right-[44px]" : "lg:left-[44px]"}`}>
                    <div className="v2-glass rounded-[22px] p-[24px] text-ivory md:p-[34px] max-lg:border-0 max-lg:bg-transparent max-lg:p-[10px] max-lg:backdrop-blur-none">
                      <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">
                        {two(i + 1)} — {c.lines.join(" ")}
                      </p>
                      <h3 className="mt-[12px] font-display text-[44px] leading-none md:text-[52px]">{c.title}</h3>
                      {rows.length ? (
                        <ul className="mt-[22px] divide-y divide-ivory/12 border-y border-ivory/12">
                          {rows.map((r, n) => (
                            <li key={n} className="flex items-baseline justify-between gap-[16px] py-[11px] text-[14px]">
                              <span>
                                {r.group ? <span className="text-gold-soft">{r.group} · </span> : null}
                                {r.name}
                                {r.duration ? <span className="text-ivory/55"> · {r.duration}</span> : null}
                              </span>
                              <span className="font-display text-[22px] leading-none">{r.price}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <div className="mt-[24px]">
                        <Pill href={c.button.href} variant="outline-light">
                          {c.button.label}
                        </Pill>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plan your day: price explorer built from the pricing page. */}
      <section id="plan" className="mx-auto max-w-[1320px] scroll-mt-[100px] px-[20px] py-[88px] md:px-[40px] md:py-[120px]">
        <Reveal className="mb-[44px] max-w-[720px]">
          <Eyebrow>{v2.planEyebrow}</Eyebrow>
          <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{v2.planHeading}</h2>
          <p className="mt-[18px] text-[16px] leading-[27px] text-muted">{v2.planText}</p>
        </Reveal>
        <Reveal>
          <PlanYourDay admission={price(admission[0].price)} overnight={overnight} categories={planCategories(pricing)} note={v2.planNote} />
        </Reveal>
      </section>

      {/* How to enjoy King Spa: the two videos, loaded only when played. */}
      <section className="bg-espresso py-[88px] text-ivory md:py-[120px]">
        <div className="mx-auto max-w-[1320px] px-[20px] md:px-[40px]">
          <Reveal className="text-center">
            <Eyebrow light center>
              Watch
            </Eyebrow>
            <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{videos.heading}</h2>
          </Reveal>
          <div className="mt-[48px] grid gap-[20px] md:mt-[64px] md:grid-cols-2">
            {videos.items.map((v, i) => (
              <Reveal key={v.youtubeId} delay={i * 120} className="relative aspect-video overflow-hidden rounded-[22px] bg-black">
                <VideoFacade id={v.youtubeId} title={v.title} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery: every photo at its own shape, in a slider. */}
      <section className="overflow-hidden py-[88px] md:py-[120px]">
        <div className="mx-auto max-w-[1320px] px-[20px] md:px-[40px]">
          <Reveal className="mb-[44px] flex items-end justify-between gap-[20px]">
            <div>
              <Eyebrow>Inside King Spa</Eyebrow>
              <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{gallery.heading}</h2>
            </div>
          </Reveal>
          <Slider label={gallery.heading} trackClassName="-mx-[20px] px-[20px] scroll-px-[20px] md:-mx-[40px] md:px-[40px] md:scroll-px-[40px]">
            {gallery.photos.map((p, i) => (
              <figure key={i} className="relative h-[300px] max-w-[86vw] shrink-0 snap-start overflow-hidden rounded-[20px] md:h-[460px]" style={{ aspectRatio: `${p.image.width} / ${p.image.height}` }}>
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 768px) 86vw, 700px" className="object-cover" />
              </figure>
            ))}
          </Slider>
        </div>
      </section>

      {/* Guest reviews (Elfsight, as before). */}
      <section className="bg-linen py-[88px] md:py-[120px]">
        <div className="mx-auto max-w-[1320px] px-[20px] md:px-[40px]">
          <Reveal className="mb-[40px] text-center">
            <Eyebrow center>Google reviews</Eyebrow>
            <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[60px]">{reviews.heading}</h2>
          </Reveal>
          <Reviews widgetId={settings.reviews.homeWidgetId} />
        </div>
      </section>

      {/* Location & hours beside the map, then the questions. */}
      <section className="mx-auto max-w-[1320px] px-[20px] py-[88px] md:px-[40px] md:py-[120px]">
        <div className="grid gap-[28px] lg:grid-cols-[400px_1fr]">
          <Reveal className="flex flex-col rounded-[26px] bg-espresso p-[30px] text-ivory md:p-[40px]">
            <Eyebrow light>Visit</Eyebrow>
            <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[48px]">{location.heading}</h2>
            <dl className="mt-[30px] space-y-[24px]">
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">{location.addressHeading}</dt>
                <dd className="mt-[8px] text-[17px] leading-[27px]">
                  <a href={mapsLink} target="_blank" rel="noopener" className="underline decoration-ivory/30 underline-offset-4 hover:decoration-gold-soft">
                    {location.address}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">{location.hoursHeading}</dt>
                <dd className="mt-[8px] text-[17px] leading-[27px] whitespace-pre-line">{location.hours}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-[0.22em] text-gold-soft uppercase">Phone</dt>
                <dd className="mt-[8px] text-[17px] leading-[27px]">
                  <a href={settings.phoneHref} className="hover:text-gold-soft">
                    {settings.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-auto pt-[34px]">
              <Pill href={mapsLink}>Get Directions</Pill>
            </div>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-[26px] bg-stone">
            <MapEmbed src={settings.maps.place} title={`Map: ${location.address}`} className="h-[380px] md:h-full md:min-h-[520px]" />
          </Reveal>
        </div>

        <div className="mt-[88px] grid gap-[40px] md:mt-[120px] lg:grid-cols-[400px_1fr] lg:gap-[28px]">
          <Reveal>
            <Eyebrow>Good to know</Eyebrow>
            <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[52px]">{faq.heading}</h2>
          </Reveal>
          <Reveal delay={120} className="border-t border-ink/15">
            {faq.items.map((q) => (
              <details key={q.question} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[24px] py-[24px] font-display text-[22px] leading-[1.25] md:text-[26px] [&::-webkit-details-marker]:hidden">
                  {q.question}
                  <span aria-hidden="true" className="relative h-[34px] w-[34px] shrink-0 rounded-full border border-ink/20 transition-colors group-open:border-gold group-open:bg-gold">
                    <span className="absolute top-1/2 left-1/2 h-px w-[12px] -translate-1/2 bg-ink group-open:bg-ivory" />
                    <span className="absolute top-1/2 left-1/2 h-[12px] w-px -translate-1/2 bg-ink transition-transform group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-[760px] pb-[26px] text-[16px] leading-[27px] text-muted">{q.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Book your spa day: the Kingspa Rewards app, beside a photo. */}
      <section className="mx-auto max-w-[1320px] px-[20px] pb-[88px] md:px-[40px] md:pb-[120px]">
        <Reveal className="grid overflow-hidden rounded-[28px] bg-linen lg:grid-cols-2">
          <div className="relative h-[300px] md:h-[420px] lg:h-auto lg:min-h-[520px]">
            <Image src={v2.appsImage.src} alt={v2.appsImage.alt} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-[30px] md:p-[56px]">
            <Eyebrow>Kingspa Rewards</Eyebrow>
            <h2 className="mt-[22px] font-display text-[40px] leading-[1.04] font-normal md:text-[56px]">{booking.heading}</h2>
            <p className="mt-[18px] text-[16px] leading-[27px] text-muted">{booking.text.trim()}</p>
            <p className="mt-[14px] text-[16px] leading-[27px] text-muted">{eCoupon.banner.subheading}</p>
            <div className="mt-[30px] flex flex-wrap gap-[12px]">
              <a href={eCoupon.apps.appStore.href} target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-[10px] rounded-full bg-ink px-[24px] text-[14px] font-medium text-ivory transition-colors hover:bg-gold">
                <AppleIcon />
                {eCoupon.apps.appStore.label}
              </a>
              <a href={eCoupon.apps.googlePlay.href} target="_blank" rel="noopener" className="inline-flex h-[52px] items-center gap-[10px] rounded-full bg-ink px-[24px] text-[14px] font-medium text-ivory transition-colors hover:bg-gold">
                <PlayIcon />
                {eCoupon.apps.googlePlay.label}
              </a>
            </div>
            <div className="mt-[18px]">
              <Pill href={booking.button.href} variant="outline">
                {booking.button.label}
              </Pill>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
