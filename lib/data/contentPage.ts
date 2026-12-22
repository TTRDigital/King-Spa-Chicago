/*
 * A page written in TTR OS (TTR-3984): a Sanity "contentPage" document shown at its own address, in the Facials page's layout
 * (the red lion banner, section headers, the FAQ, guest reviews and the booking call to action; components/pages/ContentPage.tsx).
 * Its address has two parts, /<section>/<page>/ (for example /spa/cold-plunge/), and never takes the address of a blog post.
 * This sample is not a page: it only gives the shape the studio's "Page" type is built from (sanity/schemaTypes).
 */
import { images } from "./images.ts";
import type { Img } from "../types.ts";

export type ContentPage = {
  path: string;
  title: string;
  banner: { korean: string; title: string; subtitle: string };
  intro: string[];
  image?: Img | null;
  sections: { label: string; heading: string; paragraphs: string[]; bullets: string[]; image?: Img | null }[];
  faqs: { question: string; answer: string }[];
  cta?: { title: string; text: string; button: { label: string; href: string } } | null;
  seo: { title: string; description: string };
};

/** Pure: an address a content page may have: two lowercase parts, with the slash at the end. */
export const isContentPath = (p: unknown): p is string => typeof p === "string" && /^\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(p);

export const contentPageSample: ContentPage = {
  path: "/spa/sample-page/",
  title: "Page title",
  banner: { korean: "찜질방", title: "The H1 of the page, shown in the banner", subtitle: "A short line under the banner title" },
  intro: ["The opening paragraphs, under the banner. **Bold**, *italic* and [links](/pricing/) work here and in every paragraph below."],
  image: images.bannerRed,
  sections: [{ label: "Small label over the heading", heading: "A section heading", paragraphs: ["A paragraph of the section, with [a link](/pricing/) if needed."], bullets: ["A bullet point"], image: images.bannerRed }],
  faqs: [{ question: "A question?", answer: "Its answer." }],
  cta: { title: "Ready to visit?", text: "One line that invites the visitor in.", button: { label: "Get Your $45 Day Pass", href: "/day-pass" } },
  seo: { title: "Page title – King Spa Chicago", description: "The meta description shown in search results." },
};
