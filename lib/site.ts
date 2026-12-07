// King Spa Chicago: content for the design round (TTR-3733). Words, prices, hours and photos come from the live
// site https://chi.kingspa.com as it was on Dec 7, 2026, trimmed to the client's rules in the TTR OS brain: Chicago
// photos only (the live body scrub page borrows Virginia's, so they are left out here), admission is bought in person,
// treatments are booked on site the same day, and none of the words the brand guide rules out.
import type { Img, Site } from "./types";

const img = (src: string, w: number, h: number, alt: string): Img => ({ src: `/photos/${src}.jpg`, w, h, alt });
const P = {
  dome: img("dome-hall", 1800, 1197, "The salt dome sauna and the curved staircase in the main hall at King Spa Chicago"),
  castle: img("amethyst-castle", 1170, 700, "The amethyst sauna, built like a castle with crystal walls"),
  ice: img("ice-room", 1170, 700, "The door of the Ice Room, with blue light and stone walls"),
  ocher: img("ocher-door", 1170, 700, "The painted entrance of the ocher sauna"),
  pyramid: img("gold-pyramid", 1170, 700, "The Gold Pyramid Sauna, lined with 23K gold leaf"),
  salt: img("salt-cave", 1170, 700, "Guests resting inside the warm salt sauna"),
  bulgama: img("bulgama", 1170, 700, "Guests sitting together in a traditional Korean sauna room"),
  baseRock: img("base-rock", 1528, 1352, "Heated mats in the Base Rock Sauna under warm orange light"),
  charcoal: img("charcoal", 1170, 700, "The charcoal sauna with its dark stone walls"),
  amethyst: img("amethyst-room", 1528, 1352, "Amethyst crystal clusters lining a sauna room"),
  saltDome: img("salt-dome", 1528, 1352, "The pink salt dome sauna beside the staircase"),
  bath: img("bath", 1800, 1197, "A soaking tub in the bathhouse, empty, under soft light"),
  restaurant: img("restaurant", 1800, 1197, "The Korean restaurant dining room"),
  bibimbap: img("bibimbap", 680, 382, "Korean fried rice and side dishes from the restaurant"),
  theatre: img("theatre", 1800, 1350, "The theatre room with its big screen and recliners"),
  exterior: img("exterior", 382, 510, "The King Spa and Sauna entrance on Civic Center Drive in Niles"),
  lion: img("lion", 680, 510, "The bronze lion statue outside King Spa Chicago"),
  masks: img("facial-masks", 680, 382, "Guests relaxing with facial masks"),
  steam: img("steam-room", 1800, 1200, "The steam room door in the bathhouse"),
  pool: img("pool-room", 1024, 768, "The warm pool room with its tiled tubs"),
  geode: img("amethyst-wall", 382, 510, "A golden Buddha between amethyst geodes"),
};

const APP_STORE = "https://apps.apple.com/us/app/kingspa-rewards/id6756033799";
const PLAY = "https://play.google.com/store/apps/details?id=com.kingspa.mobileapp";

export const site: Site = {
  key: "kschi",
  name: "King Spa Chicago",
  brand: "KING SPA",
  place: "& Sauna · Chicago",
  liveUrl: "https://chi.kingspa.com",
  tagline: "Come to Heal & Feel. Spa. Sauna. Bathhouse. An authentic Korean jjimjilbang in Niles, open 24 hours.",
  phone: "(847) 972-2540",
  tel: "+18479722540",
  email: "service@kingspa.com",
  address: {
    street: "809 Civic Center Dr",
    city: "Niles",
    region: "IL",
    zip: "60714",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=King+Spa+809+Civic+Center+Dr+Niles+IL+60714",
  },
  hours: [
    { label: "Open", value: "24 hours, 7 days a week, 365 days a year" },
    { label: "Entry", value: "No new entry from 2 AM to 6 AM" },
    { label: "Treatments", value: "9 AM to 11:30 PM (last scrub, acupressure and facial at 10:30 PM)" },
  ],
  hoursSpec: [{ days: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], opens: "00:00", closes: "23:59" }],
  social: [
    { label: "Instagram", url: "https://www.instagram.com/kingspachicago/" },
    { label: "Facebook", url: "https://www.facebook.com/KingSpaSaunaNiles" },
    { label: "YouTube", url: "https://www.youtube.com/@kingspa3317" },
  ],
  nav: [
    { label: "First-Time Guide", href: "/first-time-guide/" },
    { label: "Saunas", href: "/sauna-healing-rooms/" },
    { label: "Body Scrub", href: "/body-scrub/" },
    { label: "Massage", href: "/massagetherapy/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "E-Coupon", href: "/e-coupon/" },
    { label: "Blog", href: "/blog/" },
  ],
  primary: { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
  looks: [
    { key: "a", name: "Hanji", idea: "Warm and light, like Korean hanji paper. Soft ivory, terracotta accents, an elegant serif and framed photos. Welcoming for families and first-timers.", marker: "kschi-a-v1" },
    { key: "b", name: "Ember", idea: "Low light and warm, like the saunas themselves. Dark ground, fire-orange accents, full-screen photos and bold headings. Matches the brand guide's warm, low-light photo style.", marker: "kschi-b-v1" },
  ],
  theme: {
    a: { "--accent": "#a4473b", "--accent-deep": "#5b241d", "--accent-soft": "#e9b3a5" },
    b: { "--accent": "#ec8a3b", "--accent-deep": "#3d1b0c", "--accent-soft": "#f2b27a" },
  },
  home: {
    seoTitle: "Korean Spa and Sauna in Chicago | King Spa & Sauna, Niles IL",
    description: "King Spa & Sauna Chicago is an authentic Korean jjimjilbang in Niles, IL: 11 specialty saunas, a traditional bathhouse and the region's only authentic Korean Body Scrub. Open 24 hours.",
    hero: {
      eyebrow: "Korean spa and sauna · Niles, IL",
      title: "The authentic Korean spa experience",
      body: "A full-day wellness destination with specialty saunas, hot and cold pools, and traditional Korean body treatments. For over 20 years, King Spa & Sauna has brought Korean wellness traditions to Chicago.",
      img: P.dome,
      ctas: [
        { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
        { label: "First-time guide", href: "/first-time-guide/" },
      ],
    },
    facts: [
      { label: "Open", value: "24 hours, every day" },
      { label: "Admission", value: "$75 for 24 hours, paid at the desk" },
      { label: "Saunas", value: "11 specialty saunas" },
      { label: "Find us", value: "809 Civic Center Dr, Niles" },
    ],
    blocks: [
      {
        t: "intro",
        eyebrow: "Experience Korean spa culture",
        title: "Come heal and feel at King Spa & Sauna",
        body: [
          "Our saunas are built with traditional materials: oak, charcoal, clay, amethyst, Himalayan salt and 23K gold, alongside hot and cold pools, relaxation spaces and a full menu of spa treatments.",
          "At the center of it all is what you can't find anywhere else nearby: the region's only authentic Korean Body Scrub, and the Bul Han Jing Mak (Fire Sudatorium), the hottest sauna in the world at 390°F.",
        ],
        img: P.saltDome,
      },
      {
        t: "cards",
        eyebrow: "Saunas",
        title: "Embrace the heat",
        intro: "A range of traditional Korean saunas, each with its own heat and its own materials.",
        items: [
          { title: "Bul Han Jing Mak (Fire Sudatorium)", text: "The world's hottest sauna at 390°F, a 500-year-old Korean tradition.", img: P.ocher, href: "/sauna-healing-rooms/" },
          { title: "Gold Pyramid Sauna", text: "23K gold leaf spreads the heat evenly for a deep, even warmth.", img: P.pyramid, href: "/sauna-healing-rooms/" },
          { title: "Amethyst + Hinoki", text: "Calming amethyst crystals and aromatic hinoki wood together.", img: P.castle, href: "/sauna-healing-rooms/" },
          { title: "Pink Salt Dome", text: "A dome of Himalayan salt with gentle, dry heat.", img: P.salt, href: "/sauna-healing-rooms/" },
          { title: "Base Rock Sauna", text: "Lie back on mineral-rich Siraka block under warm, far-infrared heat.", img: P.baseRock, href: "/sauna-healing-rooms/" },
          { title: "Ice Room", text: "Cold air between hot rooms, to cool down and wake up.", img: P.ice, href: "/sauna-healing-rooms/" },
        ],
      },
      {
        t: "split",
        eyebrow: "Korean Body Scrub · 세신",
        title: "The region's only authentic Korean Body Scrub",
        body: [
          "A Korean Body Scrub, or seshin, is a traditional full-body exfoliation. After a soak in our hot tubs, a trained attendant uses textured mitts to lift away dead skin, leaving it remarkably smooth.",
          "Scrubs are booked on site the same day, inside the locker rooms where the bathhouses are.",
        ],
        bullets: ["Women's Classic, Aroma Gold, CBD Oil and Bubble scrubs", "Men's Classic, King and CBD Oil scrubs", "Couple's Bubble Body Scrub in a private room"],
        img: P.pool,
        cta: { label: "Explore the body scrubs", href: "/body-scrub/" },
      },
      {
        t: "cards",
        eyebrow: "More to enjoy",
        title: "Stay the whole day",
        items: [
          { title: "Korean restaurant", text: "Traditional Korean dishes and drinks, served in our dining room.", img: P.restaurant },
          { title: "Theatre room", text: "Recliners and a big screen for resting between saunas.", img: P.theatre },
          { title: "Bathhouse", text: "Gender-separated soaking tubs, steam rooms and cold plunge.", img: P.bath },
        ],
      },
      {
        t: "steps",
        eyebrow: "How it works",
        title: "Your first visit, step by step",
        items: [
          { title: "Pay admission at the desk", text: "Admission is bought in person. Show your e-coupon from the Kingspa Rewards app at the front desk." },
          { title: "Change into spa attire", text: "You get a locker, spa clothes and towels. Your locker key works as your tab." },
          { title: "Saunas and bathhouse", text: "Dry areas and saunas are co-ed in spa clothing; the bathhouse is gender-separated." },
          { title: "Book a treatment", text: "Body scrubs, massage and facials are booked on site the same day, first come, first served." },
        ],
      },
      {
        t: "faq",
        title: "Questions first-timers ask",
        items: [
          { q: "What is a jjimjilbang?", a: "A jjimjilbang is a traditional Korean spa where you can spend the whole day relaxing, sweating and restoring. There is no schedule: arrive when you like, stay as long as you want, and move at your own pace." },
          { q: "Do I need a reservation?", a: "No. Admission and treatments are first come, first served, and treatments are booked on site the same day." },
          { q: "Is it co-ed?", a: "The wet areas (baths, showers and pools) are gender-separated. The dry areas, including all 11 saunas and the relaxation lounges, are co-ed, and everyone wears the spa clothing we provide." },
          { q: "Can I bring my kids?", a: "Yes, guests 8 years and older are welcome." },
          { q: "Can I stay overnight?", a: "Yes. Admission covers 24 hours. Staying past 2 AM adds a $20 overnight charge, and no new guests enter between 2 AM and 6 AM." },
        ],
      },
      { t: "visit", title: "Location and hours" },
      {
        t: "cta",
        title: "Come to heal and feel",
        body: "Download the free Kingspa Rewards app for your e-coupon, then show it at the front desk.",
        primary: { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
        secondary: { label: "See pricing", href: "/pricing/" },
      },
    ],
  },
  pages: [
    {
      kind: "service",
      path: "/body-scrub/",
      crumb: "Body Scrub",
      seoTitle: "Korean Body Scrub in Chicago | King Spa & Sauna",
      description: "The region's only authentic Korean Body Scrub (seshin) at King Spa & Sauna in Niles: women's, men's and couple's scrubs, booked on site the same day.",
      eyebrow: "Korean Body Scrub · 세신",
      title: "Reveal your best skin with a Korean Body Scrub in Chicago",
      lead: "For generations, Korean women and men have turned to the body scrub ritual, seshin, for skin renewal. King Spa Chicago is the only place in the region offering genuine Korean Body Scrubs.",
      img: P.bath,
      ctas: [
        { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
        { label: "See prices", href: "/pricing/" },
      ],
      blocks: [
        {
          t: "intro",
          eyebrow: "A time-honored tradition",
          title: "What is a Korean Body Scrub?",
          body: [
            "A Korean Body Scrub, or seshin, is a traditional full-body exfoliation performed in authentic Korean bathhouses.",
            "After soaking in our hot tubs to soften the skin, a trained attendant uses textured mitts to remove dead skin cells, revealing remarkably smooth skin underneath. It also helps your skin take in moisturizer long after you leave.",
          ],
          img: P.steam,
        },
        {
          t: "prices",
          eyebrow: "Women's body scrubs",
          title: "Women's scrub menu",
          items: [
            { name: "Classic Body Scrub", price: "$110", note: "40 minutes of deep exfoliation." },
            { name: "Aroma Gold Body Scrub", price: "$180", note: "80 minutes: scrub plus oil treatment." },
            { name: "CBD Oil Body Scrub", price: "$220", note: "90 minutes: scrub plus CBD oil therapy." },
            { name: "Bubble Body Scrub", price: "$240", note: "90 minutes: scrub, oil and bubble treatment." },
          ],
          notes: ["Prices as shown on the live pricing page on Dec 7, 2026. Tips are not included."],
        },
        {
          t: "prices",
          eyebrow: "Men's body scrubs",
          title: "Men's scrub menu",
          items: [
            { name: "Classic Body Scrub", price: "$100", note: "30 minutes, the traditional technique." },
            { name: "King Body Scrub", price: "$150", note: "70 minutes: scrub plus therapeutic bodywork." },
            { name: "CBD Oil Body Scrub", price: "$200", note: "90 minutes: scrub plus CBD oil therapy." },
          ],
        },
        {
          t: "split",
          eyebrow: "For two",
          title: "Couple's Bubble Body Scrub",
          body: [
            "Enjoy the Bubble Body Scrub together in a dedicated private room: the exfoliation of a Korean Body Scrub with the soft foam of a Turkish bubble bath.",
            "Couple's scrubs are booked at the second-floor kiosk.",
          ],
          img: P.pool,
          flip: true,
        },
        {
          t: "steps",
          eyebrow: "How it works",
          title: "Your body scrub, step by step",
          items: [
            { title: "Pay admission", text: "Pay at the front desk and get your locker wristband." },
            { title: "Book in the locker room", text: "Speak with a staff member in the locker room to schedule your scrub." },
            { title: "Steam and soak", text: "Soak 15 to 30 minutes in the hot tubs. Nudity is customary in the bathhouse." },
            { title: "Scrub, rinse, renew", text: "Your attendant scrubs and rinses you, then the saunas and lounges are yours." },
          ],
        },
        {
          t: "faq",
          title: "Body scrub questions",
          items: [
            { q: "Can I book a body scrub online?", a: "No. Scrubs are booked on site the same day, in the locker room or, for couples, at the second-floor kiosk." },
            { q: "When is the last scrub?", a: "Treatments run from 9 AM to 11:30 PM, and the last body scrub starts at 10:30 PM." },
            { q: "Is admission included?", a: "No. Admission is paid at the front desk. Some treatments include free admission on your next visit within 30 days; ask at the desk." },
          ],
        },
        {
          t: "cta",
          title: "Ready for your first Korean Body Scrub?",
          body: "Get your e-coupon in the Kingspa Rewards app, then book your scrub when you arrive.",
          primary: { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
          secondary: { label: "First-time guide", href: "/first-time-guide/" },
        },
      ],
    },
    {
      kind: "booking",
      path: "/e-coupon/",
      crumb: "E-Coupon",
      seoTitle: "King Spa E-Coupon | Kingspa Rewards App | King Spa & Sauna Chicago",
      description: "Get your King Spa Chicago e-coupon in the free Kingspa Rewards app and show it at the front desk. How admission works, what the day pass includes and the terms.",
      eyebrow: "Plan your visit",
      title: "Get your King Spa e-coupon in the Kingspa Rewards app",
      lead: "Download the free Kingspa Rewards app to claim your e-coupon for Chicago's authentic Korean spa experience, earn rewards on every visit and hear about new offers first.",
      img: P.baseRock,
      ctas: [
        { label: "Download on the App Store", href: APP_STORE, event: "app_store_click", external: true },
        { label: "Get it on Google Play", href: PLAY, event: "play_store_click", external: true },
      ],
      blocks: [
        {
          t: "steps",
          eyebrow: "Three steps",
          title: "How to get your e-coupon",
          items: [
            { title: "Download the app", text: "Get the free Kingspa Rewards app on your iPhone or Android phone." },
            { title: "Create your account", text: "Sign up for free in the app." },
            { title: "Show it at the desk", text: "Show your e-coupon in the app at the front desk when you visit." },
          ],
        },
        {
          t: "form",
          title: "Prefer not to download the app?",
          intro: "No problem. Sign up below and we'll email your e-coupon to you instead. Please check your spam folder if you don't see it.",
          button: "Email me the e-coupon",
          note: "Staging preview: this form sends nothing yet. In the full build it goes to TTR OS.",
        },
        {
          t: "list",
          title: "Your day pass includes",
          items: [
            "All-day admission, no appointment needed",
            "All 11 specialty saunas, including the Bul Han Jing Mak (Fire Sudatorium) at 390°F and the Gold Pyramid Sauna",
            "Gender-separated bathhouse with soaking tubs, cold plunge and steam rooms",
            "Relaxation lounges and heated floors",
            "Locker, towels and spa attire",
          ],
          img: P.salt,
        },
        {
          t: "prices",
          eyebrow: "Admission",
          title: "Admission, paid at the front desk",
          items: [
            { name: "Admission", price: "$75", note: "Up to 24 hours. More than 24 hours: another $75." },
            { name: "Overnight", price: "+$20", note: "For guests staying past 2 AM." },
          ],
          notes: [
            "E-coupon offers, terms and expiration dates are shown in the Kingspa Rewards app or in your e-coupon email. Admission only, Chicago location only.",
            "Can't be combined with other promotions or third-party vouchers (including Groupon, LivingSocial, Amazon or Gilt City). Food, drinks and spa services are not included.",
            "Guests must be 8 or older. Outside food, alcohol, glass containers, blankets and pillows are not permitted.",
          ],
        },
        { t: "visit", title: "Location and hours" },
      ],
    },
    {
      kind: "post",
      path: "/uncategorized/the-authentic-korean-spa-experience/",
      crumb: "The Authentic Korean Spa Experience",
      category: { label: "Blog", href: "/blog/" },
      seoTitle: "The Authentic Korean Spa Experience | King Spa & Sauna Chicago",
      description: "What a Korean spa (jjimjilbang) is, what to expect at King Spa Chicago, the treatments, and tips for your first visit.",
      title: "The authentic Korean spa experience",
      dek: "What a jjimjilbang is, what to expect when you walk in, and how to make the most of your first visit.",
      published: "2026-04-14",
      updated: "2026-04-14",
      readMinutes: 5,
      author: {
        name: "King Spa & Sauna",
        role: "Chicago team",
        bio: "Written by the team at King Spa & Sauna in Niles, home of Chicago's authentic Korean jjimjilbang for over 20 years.",
        placeholder: true,
      },
      img: P.bulgama,
      sections: [
        {
          h2: "What is a jjimjilbang?",
          paras: [
            "The Korean spa, known as a jjimjilbang (찜질방), blends relaxation, wellness and time together. Originating in Korea, these spas offer saunas, baths and treatments designed to restore body and mind.",
            "This guide covers what makes the authentic Korean spa experience special, the treatments available and tips for your visit.",
          ],
        },
        {
          h2: "What to expect at a Korean spa",
          paras: ["When you arrive you'll find a calm atmosphere designed for rest. Here are the key features you can expect."],
          bullets: [
            "Saunas and rooms: a range of saunas, hot and cold baths and relaxation areas, each with its own materials, such as clay, salt or amethyst.",
            "The Korean Body Scrub: the highlight for many guests, performed by skilled attendants to exfoliate the skin.",
            "Baths: hot tubs, steam and a cold plunge to soothe muscles between saunas.",
          ],
        },
        {
          h2: "A place to spend time together",
          paras: [
            "Korean spas are not only about relaxing alone; they are social spaces too. Families and friends often visit together, share meals and spend the day in the common areas.",
          ],
        },
        {
          h2: "Tips for your visit",
          paras: ["To make the most of your Korean spa experience:"],
          bullets: [
            "Arrive early, to give yourself time to explore and try a treatment.",
            "Drink plenty of water before, during and after.",
            "Try a little of everything: different saunas, the bathhouse and a scrub.",
            "Respect the etiquette: shower before entering the baths and keep the atmosphere quiet.",
          ],
        },
      ],
      aside: { title: "Planning your first visit?", text: "Get your e-coupon in the Kingspa Rewards app, then show it at the front desk.", cta: { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" } },
      related: [
        { title: "First-time guide", text: "Everything to know before your first visit.", img: P.dome, href: "/first-time-guide/", meta: "Plan your visit" },
        { title: "Korean Body Scrub", text: "The region's only authentic Korean Body Scrub.", img: P.bath, href: "/body-scrub/", meta: "Treatments" },
        { title: "Sauna and healing rooms", text: "Eleven saunas, from the Fire Sudatorium to the Ice Room.", img: P.pyramid, href: "/sauna-healing-rooms/", meta: "Explore" },
      ],
      faq: [
        { q: "Do I need a reservation?", a: "No. King Spa Chicago is first come, first served, and treatments are booked on site the same day." },
        { q: "What should I bring?", a: "Nothing special: you get a locker, spa attire and towels when you check in." },
        { q: "Is King Spa co-ed?", a: "The baths, showers and pools are gender-separated. The saunas and lounges are co-ed, in the spa clothing we provide." },
      ],
      cta: {
        title: "Visit King Spa & Sauna",
        body: "Open 24 hours at 809 Civic Center Dr in Niles. Get your e-coupon, then show it at the front desk.",
        primary: { label: "Get your e-coupon", href: "/e-coupon/", event: "ecoupon_click" },
        secondary: { label: "See pricing", href: "/pricing/" },
      },
    },
  ],
  footerNote: "© King Spa & Sauna Chicago. Staging preview by TTR Digital Marketing: hidden from Google, not the live site.",
};
