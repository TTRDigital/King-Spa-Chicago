import "./facials.css";
import Image from "next/image";
import Link from "next/link";
import type { ContentPage } from "@/lib/data/contentPage";
import { facialsPage } from "@/lib/data/pages/facials";
import { firstTimeGuidePage } from "@/lib/data/pages/firstTimeGuide";
import { images } from "@/lib/data/images";
import { getSettings } from "@/lib/content";
import { faqPageSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { Inline } from "@/components/ui/RichText";
import { Reviews } from "@/components/ui/Reviews";
import { TreatmentBanner } from "@/components/sections/TreatmentBanner";

/**
 * A page written in TTR OS (TTR-3984), in the Facials page's own layout and stylesheet (facials.css, the reference page): no new design.
 * The red lion banner (its title is the page's h1), the opening paragraphs and photo as in the Facials intro, then each section with the
 * Facials section header (label, heading, gold divider), its paragraphs, bullets and photo; the FAQ accordion, the guest reviews and the
 * call to action (the First-time guide's general one when the page has none of its own). Sections alternate the Facials white and cream bands.
 */
export async function ContentPageView({ page }: { page: ContentPage }) {
  const settings = await getSettings();
  // The page's own call to action, else the site's general one (the First-time guide's, word for word: no new words on the page).
  const g = firstTimeGuidePage.cta;
  const cta = page.cta?.title && page.cta.button?.href ? page.cta : { title: g.heading, text: g.text, button: g.button };
  return (
    <>
      {page.faqs.length ? <JsonLd data={faqPageSchema(page.faqs)} /> : null}
      <TreatmentBanner
        {...page.banner}
        titleAs="h1"
        image={images.bannerRed}
        className="px-[10px] py-[150px] md:px-0 md:py-[244px]"
        koreanClassName="font-['Tang_Garland',serif] text-[32px] leading-[32px] font-normal"
        titleClassName="text-[45px] leading-[45px] font-normal md:text-[96px] md:leading-[96px]"
        subtitleClassName="text-[20px] leading-[20px] font-normal md:text-[32px] md:leading-[32px]"
      />
      <div className="pg-facials">
        <div className="ks-wrapper">
          {page.intro.length || page.image ? (
            <section className="ks-intro">
              <div className="ks-intro-inner">
                {page.image ? (
                  <div className="ks-intro-image-wrapper">
                    <Image src={page.image.src} alt={page.image.alt} width={page.image.width} height={page.image.height} sizes="(max-width: 940px) 100vw, 900px" />
                  </div>
                ) : null}
                <div className="ks-why-content">
                  {page.intro.map((p, i) => (
                    <p key={i} className="ks-enhance-text">
                      <Inline text={p} />
                    </p>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {page.sections.map((s, i) => (
            <section key={i} className={i % 2 === 0 ? "ks-why-section" : "ks-intro"}>
              <div className="ks-section-header" style={{ paddingTop: 0 }}>
                {s.label ? <span className="ks-section-label">{s.label}</span> : null}
                <h2 className="ks-section-title">{s.heading}</h2>
                <div className="ks-divider" />
              </div>
              <div className="ks-why-content">
                {s.image ? (
                  <div className="ks-intro-image-wrapper">
                    <Image src={s.image.src} alt={s.image.alt} width={s.image.width} height={s.image.height} sizes="(max-width: 940px) 100vw, 800px" />
                  </div>
                ) : null}
                {(s.paragraphs ?? []).map((p, j) => (
                  <p key={j} className="ks-enhance-text">
                    <Inline text={p} />
                  </p>
                ))}
                {s.bullets?.length ? (
                  <ul className="ks-prep-list" style={{ maxWidth: 640, margin: "0 auto" }}>
                    {s.bullets.map((b, j) => (
                      <li key={j}>
                        <Inline text={b} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}

          {page.faqs.length ? (
            <section className="ks-faq-section">
              <div className="ks-section-header" style={{ paddingTop: 0 }}>
                <span className="ks-section-label">{facialsPage.faq.label}</span>
                <h2 className="ks-section-title">Frequently Asked Questions</h2>
                <div className="ks-divider" />
              </div>
              <div className="ks-faq-container">
                {page.faqs.map((f) => (
                  <details key={f.question} className="ks-accordion-item">
                    <summary>
                      {f.question}
                      <div className="ks-accordion-icon" />
                    </summary>
                    <div className="ks-accordion-content">
                      <Inline text={f.answer} />
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <section className="ks-testimonials-section">
            <div className="ks-section-header" style={{ paddingTop: 0 }}>
              <span className="ks-section-label">{facialsPage.reviews.label}</span>
              <h2 className="ks-section-title">{facialsPage.reviews.title}</h2>
              <div className="ks-divider" />
            </div>
            <div style={{ maxWidth: 1100, margin: "40px auto 0" }}>
              <Reviews widgetId={settings.reviews.pagesWidgetId} />
            </div>
          </section>

          <section className="ks-cta-section">
            <div className="ks-cta-content">
              <h2 className="ks-cta-title">{cta.title}</h2>
              <p className="ks-cta-text">{cta.text}</p>
              <Link className="ks-cta-button" href={cta.button.href}>
                {cta.button.label}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
