/*
 * Draft blog articles waiting for Kia's and the client's approval (TTR-2502).
 *
 * They are built as their own pages at /<category>/<slug>/ in the blog design,
 * marked noindex, and left out of the sitemap, the blog list and the category
 * archives. They are not in Sanity yet: once approved, each one moves into
 * /cms > Blog posts and the noindex comes off.
 *
 * Inline text supports [link text](/page/), **bold** and *italic* (components/ui/RichText).
 */
import type { Img, Seo } from "@/lib/types";
import { images } from "./images.ts";

export type DraftBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] };

export type DraftSection = { heading: string; blocks: DraftBlock[] };

export type DraftPost = {
  slug: string;
  category: string;
  categoryName: string;
  title: string;
  date: string;
  authorName: string;
  image: Img;
  /** The direct answer under the H1, before the first heading. */
  intro: string;
  sections: DraftSection[];
  faq: { question: string; answer: string }[];
  closing: string;
  seo: Seo;
};

export const draftPosts: DraftPost[] = [
  {
    slug: "korean-spa-vs-day-spa",
    category: "uncategorized",
    categoryName: "Uncategorized",
    title: "Korean Spa vs. Day Spa: What Is the Difference?",
    date: "2026-11-20T09:00:00",
    authorName: "King Spa & Sauna",
    image: images.loungeRedChairs,
    intro:
      "A day spa is usually built around a booked treatment in a private room. A Korean spa, or jjimjilbang (찜질방), is built around a whole day: gender-separated baths, co-ed heated sauna rooms, lounges and Korean food, with treatments as an extra. At King Spa Chicago in Niles, admission covers the saunas, baths and lounges, and you add a treatment once you arrive.",
    sections: [
      {
        heading: "What is a Korean spa?",
        blocks: [
          { type: "p", text: "A Korean spa is a jjimjilbang (찜질방): a bathhouse and sauna house where people spend hours, not minutes. *Jjimjil* is the Korean word for warming the body in heated rooms, and *bang* means room." },
          { type: "p", text: "In Korea, the jjimjilbang has long been a place where families and friends spend the day together, moving between warm rooms, sharing meals and resting. King Spa Chicago brings that tradition to Niles, with rooms built from natural materials such as Himalayan salt, Korean yellow ocher (hwangto), amethyst and gold leaf. Each one is described on our [sauna and healing rooms page](/sauna-healing-rooms/)." },
        ],
      },
      {
        heading: "How is a Korean spa different from a day spa?",
        blocks: [
          { type: "p", text: "The biggest difference is what you pay for and how you spend your time. This is how the two usually compare:" },
          {
            type: "list",
            items: [
              "**What you pay for:** a day spa charges for each treatment. A Korean spa charges admission for the facility, and treatments are added on top.",
              "**How long you stay:** a day spa visit often lasts about as long as your treatment. At King Spa Chicago, one admission covers up to 24 hours.",
              "**Where you spend the day:** a day spa has treatment rooms and a waiting area. A Korean spa has baths, a range of heated sauna rooms, a cold room, lounges, a theatre room and a restaurant.",
              "**Who you go with:** a day spa is often a solo visit. A jjimjilbang is a shared space, and couples and friends can spend the day together in the co-ed sauna areas.",
              "**Booking:** many day spas run on appointments. At King Spa Chicago there are no reservations: admission is bought in person, and treatments are booked on-site the same day.",
            ],
          },
        ],
      },
      {
        heading: "Why does a Korean spa have so many sauna rooms?",
        blocks: [
          { type: "p", text: "Each room offers a different temperature and a different natural material, and guests move between them at their own pace. At King Spa Chicago the rooms range from the Ice Room, kept just above freezing, to the Fire Sudatorium (Bul Han Jing Mak), a stone dome heated by burning oak wood that reaches about 390°F." },
          { type: "p", text: "In between are gentler rooms such as the Salt Room, the Ocher Room and the Amethyst Room, and warmer ones such as the Gold Pyramid Sauna and the Bul Ga Ma Sauna. Between rooms, guests rest in the lounges, on heated stone beds or in the theatre room." },
        ],
      },
      {
        heading: "What do you wear at a Korean spa?",
        blocks: [
          { type: "p", text: "In the co-ed sauna rooms and lounges, everyone wears the loungewear provided with admission. The baths are separated by gender, and guests bathe without clothing there, which is part of Korean bathing culture." },
          { type: "p", text: "Towels and loungewear are provided, so you do not need to pack much. Our [first-time guide](/first-time-guide/) covers what to bring and how the day works." },
        ],
      },
      {
        heading: "What treatments does a Korean spa offer?",
        blocks: [
          { type: "p", text: "Treatments are where a Korean spa and a day spa overlap, but the signature treatment is different. The [Korean Body Scrub](/body-scrub/), or seshin (세신), is a full-body exfoliation done by an attendant in the gender-separated bathhouse, and it is a long-standing part of Korean bathing culture." },
          { type: "p", text: "King Spa Chicago also offers [massage therapy](/massagetherapy/) and [facials](/facials/). Every treatment is booked on-site on the day of your visit, at the Treatment Desk or with a locker-room attendant, and costs extra on top of admission." },
        ],
      },
      {
        heading: "How do you pay at a Korean spa?",
        blocks: [
          { type: "p", text: "At King Spa Chicago, your locker key works as your tab. Treatments, food and drinks are added to it during the day, and you settle everything at checkout when you leave." },
          { type: "p", text: "Re-entry is not allowed once you check out, so most guests finish their day before they head to the front desk." },
        ],
      },
      {
        heading: "Is a Korean spa a good fit for you?",
        blocks: [
          { type: "p", text: "If you want one treatment and then want to head home, a day spa may suit you. If you would like a slower day of warm rooms, rest and Korean food, with a treatment if you choose, a jjimjilbang is built for exactly that." },
          { type: "p", text: "Some guests come only for the sauna rooms and lounges. Others add a treatment. Both are a normal way to spend a day at a Korean spa." },
        ],
      },
    ],
    faq: [
      { question: "Is a Korean spa the same as a sauna?", answer: "No. A sauna is one heated room. A Korean spa has several sauna rooms at different temperatures, plus baths, lounges and food, all under one admission." },
      { question: "Are Korean spas co-ed?", answer: "Partly. At King Spa Chicago the sauna rooms, lounges and common areas are co-ed, and everyone wears the provided loungewear. The baths are separated by gender." },
      { question: "Do I need a reservation at King Spa Chicago?", answer: "No. Admission is bought in person, and treatments are booked on-site the same day. There are no reservations for either." },
      { question: "Is there food at a Korean spa?", answer: "Yes. King Spa Chicago has an on-site Korean restaurant, and anything you order goes on your locker key tab." },
      { question: "How long can you stay at a Korean spa?", answer: "At King Spa Chicago, one admission covers up to 24 hours, with no set time limit within that." },
    ],
    closing: "Ready for your first jjimjilbang day? Get the [King Spa Chicago e-coupon](/e-coupon/) in the King Spa Rewards app, then visit us at 809 Civic Center Dr in Niles. Come to Heal & Feel.",
    seo: {
      title: "Korean Spa vs Day Spa: What Is the Difference? | King Spa Chicago",
      description: "A Korean spa (jjimjilbang) is a whole day of baths, sauna rooms, lounges and food, with treatments as an extra. See how it compares with a day spa.",
    },
  },
  {
    slug: "fire-sudatorium-bul-han-jing-mak",
    category: "uncategorized",
    categoryName: "Uncategorized",
    title: "What Is the Fire Sudatorium (Bul Han Jing Mak)?",
    date: "2026-11-20T09:00:00",
    authorName: "King Spa & Sauna",
    image: images.galleryLounge,
    intro:
      "The Fire Sudatorium, called Bul Han Jing Mak (불한증막) in Korean, is a dome-shaped sauna heated by burning oak wood, in the Korean hanjeungmak (한증막) tradition. At King Spa Chicago in Niles it is the warmest room in the spa, at about 390°F, so guests go in wrapped in a thick blanket for a short session.",
    sections: [
      {
        heading: "Where does the Bul Han Jing Mak come from?",
        blocks: [
          { type: "p", text: "The hanjeungmak is a traditional Korean sweat room: a dome of stone and earth warmed by a wood fire. Records of the hanjeungmak go back to the 15th century, during the Joseon Dynasty, which makes it one of the oldest roots of today's jjimjilbang (찜질방)." },
          { type: "p", text: "*Bul* means fire in Korean, so Bul Han Jing Mak describes a hanjeungmak heated by fire. At King Spa Chicago the dome is heated by burning oak wood, in the traditional kiln style, and it sits in the co-ed sauna area beside the lounge chairs." },
        ],
      },
      {
        heading: "What temperature is the Fire Sudatorium?",
        blocks: [
          { type: "p", text: "The Fire Sudatorium reaches about 390°F, far warmer than any other room at King Spa Chicago. King Spa describes it as the hottest sauna in the world." },
          { type: "p", text: "For comparison, the gentler rooms such as the Salt Room, the Ocher Room and the Amethyst Room run at about 100 to 115°F, and the warmer rooms such as the Base Rock Room, the Gold Pyramid Sauna and the Bul Ga Ma Sauna run at about 120 to 155°F. The Fire Sudatorium is warmed by the fire-heated stone dome rather than by steam." },
        ],
      },
      {
        heading: "Why do guests wear a blanket inside?",
        blocks: [
          { type: "p", text: "Because the room is so warm, guests enter the Fire Sudatorium wrapped in a thick blanket, and King Spa Chicago's own sauna guide lists a protective cloth as required. In Korea, hanjeungmak guests have long covered themselves with a heavy cloth in the same way." },
          { type: "p", text: "Under the blanket, guests wear the loungewear provided with admission, as they do everywhere in the co-ed sauna area." },
        ],
      },
      {
        heading: "How long do people stay in the Fire Sudatorium?",
        blocks: [
          { type: "p", text: "Sessions are short. King Spa Chicago's sauna guide suggests 5 to 10 minutes in the Fire Sudatorium, compared with 15 to 20 minutes for the other warm rooms." },
          {
            type: "list",
            items: [
              "If you feel dizzy or uncomfortable, the guide asks you to leave the room and rest.",
              "It suggests drinking water before, during and after your visit.",
              "It suggests resting in the lounges between rooms, and brief visits to the Ice Room, kept at about 30 to 35°F, between warm rooms.",
            ],
          },
        ],
      },
      {
        heading: "Who can use the Fire Sudatorium?",
        blocks: [
          { type: "p", text: "The Fire Sudatorium is open to guests 15 and older. It is included with admission, along with the other sauna rooms, the baths, the lounges and the theatre room." },
          { type: "p", text: "If it is your first time at a Korean spa, our [first-time guide](/first-time-guide/) explains how the day works, from the locker key to the co-ed sauna area." },
        ],
      },
      {
        heading: "How is the Fire Sudatorium different from the Bul Ga Ma Sauna?",
        blocks: [
          { type: "p", text: "Both are Korean kiln-style rooms, but they are heated in different ways. The Bul Ga Ma Sauna, which King Spa describes as patented, uses specially treated elvan stones that give off infrared heat, at about 155°F. The Fire Sudatorium is heated by an oak wood fire and runs far warmer, at about 390°F." },
          { type: "p", text: "You can see every room, with its temperature and materials, on our [sauna and healing rooms page](/sauna-healing-rooms/)." },
        ],
      },
      {
        heading: "What else is there to do between sessions?",
        blocks: [
          { type: "p", text: "The sauna rooms are one part of a jjimjilbang day. In the gender-separated bathhouse you can add a [Korean Body Scrub](/body-scrub/), the traditional full-body exfoliation known as seshin (세신), booked on-site the same day. The lounges, the heated stone beds, the theatre room and the Korean restaurant are there for the time in between." },
        ],
      },
    ],
    faq: [
      { question: "What does Bul Han Jing Mak mean?", answer: "*Bul* means fire, and *hanjeungmak* is the traditional Korean domed sweat room. Together they describe a hanjeungmak heated by a wood fire." },
      { question: "Is the Fire Sudatorium included with admission?", answer: "Yes. Admission at King Spa Chicago includes the sauna rooms, the baths, the lounges and the theatre room. Treatments, food and drinks are extra." },
      { question: "Do I need to book the Fire Sudatorium?", answer: "No. There are no reservations at King Spa Chicago. Admission is bought in person, and the sauna rooms are open to guests once inside." },
      { question: "What do I wear in the Fire Sudatorium?", answer: "The loungewear provided with admission, with a thick blanket or protective cloth wrapped around you inside the dome." },
      { question: "Is the Fire Sudatorium the same as a steam room?", answer: "No. It is warmed by a fire-heated stone dome, not by steam, and it runs much warmer than a steam room." },
    ],
    closing: "Want to see the Fire Sudatorium for yourself? Get the [King Spa Chicago e-coupon](/e-coupon/) in the King Spa Rewards app, then visit us at 809 Civic Center Dr in Niles. Come to Heal & Feel.",
    seo: {
      title: "What Is a Fire Sudatorium (Bul Han Jing Mak)? | King Spa Chicago",
      description: "The Fire Sudatorium, or Bul Han Jing Mak, is a Korean dome sauna heated by an oak wood fire. Its temperature and what to know at King Spa Chicago in Niles.",
    },
  },
];
