/* Body Scrub (/body-scrub/): built-in content, copied from chi.kingspa.com/body-scrub/. Edited in /cms > Pages > Body Scrub. */
import { images } from "../images.ts";

export const bodyScrubPage = {
  seo: { title: "Body Scrub – King Spa Chicago", description: "" },
  banner: {
    korean: "세신",
    title: "Reveal Your Best Skin Ever With a \nKorean Body Scrub in Chicago",
    subtitle: "A Time-Honored Tradition for Radiant, Renewed Skin",
  },
  tradition: {
    heading: "Skincare Rooted in Centuries of Korean Tradition",
    text: "For generations, Korean women and men have turned to the body scrub ritual—known as *seshin* (세신)—as the cornerstone of skin health and renewal. At King Spa Chicago, we bring this authentic tradition to the Midwest as the only destination in the region offering genuine Korean Body Scrubs. Performed by skilled attendants using time-honored techniques, our treatments deeply exfoliate, restore circulation, and reveal the softest, most radiant skin you’ve ever felt.",
  },
  whatIs: {
    heading: "What Is a Korean Body Scrub?",
    text: "A Korean Body Scrub, or *seshin*, is a traditional full-body exfoliation performed in authentic Korean bathhouses. After soaking in our therapeutic hot tubs to soften the skin, a trained attendant uses textured mitts to vigorously remove dead skin cells and impurities—revealing remarkably smooth, glowing skin underneath. This thorough treatment also boosts circulation and helps your skin better absorb moisturizers long after you leave.",
    image: images.hotTubs,
  },
  explore: {
    heading: "Explore Our Body Scrub Treatments",
    tabs: [
      {
        label: "Women's Body Scrub",
        items: [
          { title: "Aroma Gold Body Scrub", text: "Our signature 80-minute experience combines a full Korean Body Scrub with a luxurious oil treatment designed for deep relaxation and skin nourishment." },
          { title: "CBD Oil Body Scrub", text: "A 90-minute restorative journey pairing thorough exfoliation with CBD-infused oil therapy to calm tension and soothe the body." },
          { title: "Bubble Body Scrub", text: "Our newest offering combines the Korean Body Scrub with an oil treatment and an indulgent bubble therapy for the ultimate full-body renewal." },
          { title: "Marine Algae Body Scrub", text: "Our most complete 90-minute ritual pairs a full Korean Body Scrub with a marine algae wrap, scalp treatment, body oil, and a finishing facial mask for total head-to-toe renewal." },
        ],
        button: { label: "Explore Women’s Body Scrubs", href: "/body-scrub/womens-body-scrubs/" },
        image: images.towels,
      },
      {
        label: "Men's Body Scrub",
        items: [
          { title: "Classic Body Scrub", text: "A standard 30-minute Korean body scrub that focuses on deep exfoliation and skin rejuvenation" },
          { title: "King Body Scrub Scrub", text: "A 70-minute treatment that goes beyond exfoliation, combining the traditional Korean Body Scrub with additional therapeutic bodywork for complete renewal." },
          { title: "CBD Oil Body Scrub", text: "A 90-minute experience pairing deep exfoliation with CBD oil therapy to ease muscle tension and restore the body." },
        ],
        button: { label: "Explore Men's Body Scrubs", href: "/body-scrub/mens-body-scrubs/" },
        image: images.showers,
      },
    ],
  },
  benefits: {
    heading: "Benefits of a Korean Body Scrub",
    text: "A Korean Body Scrub offers far more than soft skin—it’s a centuries-old ritual that promotes deep exfoliation, healthy circulation, and lasting hydration. Here’s what this rejuvenating treatment can do for you:",
    cards: [
      {
        icon: images.iconExfoliate,
        title: "Deep Exfoliation for Radiant Skin",
        points: [
          "Removes layers of dead skin cells to reveal a fresher, more luminous complexion",
          "Refines skin texture for a remarkably soft, silky feel",
          "Helps unclog pores, reducing breakouts and ingrown hairs",
        ],
      },
      {
        icon: images.iconCirculation,
        title: "Boosts Circulation & Detoxification",
        points: [
          "Stimulates blood flow to promote overall skin health and vitality",
          "Supports lymphatic drainage to help flush out toxins",
          "Leaves you feeling refreshed, light, and revitalized",
        ],
      },
      {
        icon: images.iconHydration,
        title: "Maximizes Hydration & Product Absorption",
        points: [
          "Prepares skin to absorb moisturizers and treatments more effectively",
          "Enhances the benefits of oils and lotions for longer-lasting hydration",
          "Reveals skin that looks and feels more youthful",
        ],
      },
    ],
  },
  howItWorks: {
    eyebrow: "How It Works:",
    heading: "Step-by-Step Body Scrub Experience",
    steps: [
      {
        icon: images.iconSteamSoak,
        title: "Steam and Soak",
        text: "Begin with a soak of up to 15 minutes in our therapeutic hot tubs, located in the gender-separated bathhouse. Step out sooner if you feel hot or lightheaded. The warm water opens your pores and softens your skin, preparing your body for thorough exfoliation. As is customary in Korean Body Scrub tradition, nudity is required in the bathhouse area to ensure a complete treatment.",
      },
      {
        icon: images.iconExfoliation,
        title: "Exfoliation",
        text: "Using traditional Korean exfoliating mitts, your skilled attendant will perform a full-body scrub, vigorously removing dead skin cells, impurities, and buildup. You’ll be amazed at the visible results—and the remarkably smooth skin underneath.",
      },
      {
        icon: images.iconRinse,
        title: "Rinse and Renew",
        text: "After your exfoliation, you’ll be rinsed with warm water and can shower before continuing your spa day. From here, enjoy our specialty saunas, hydrotherapy pools, relaxation lounges, and more—all included with your admission.",
      },
    ],
  },
  booking: {
    heading: "How to Book Your Korean Body Scrub",
    text: "Booking your Korean Body Scrub at King Spa Chicago is simple. Body scrub treatments are arranged inside the locker rooms, where our gender-separated bathhouses are located. Just speak with a staff member in the locker room, and they’ll help you schedule your treatment.",
    stepsHeading: "Follow these steps for the best experience:",
    steps: [
      { title: "Book your scrub:", text: "Pay your admission at the front desk and receive your locker wristband." },
      { title: "Head to the bathhouse", text: "Enter the locker room, change, and speak with a staff member to book your scrub." },
      { title: "Soak and prepare", text: "Spend up to 15 minutes in the hot tubs to soften your skin before your treatment." },
      { title: "Enjoy your scrub", text: "Your attendant will find you when it's time for your treatment." },
      { title: "Continue your spa day", text: "After your scrub, explore our saunas, pools, and relaxation spaces for as long as you'd like." },
    ],
  },
  reviewsHeading: "Guest Reviews",
  faq: {
    heading: "Frequently Asked Questions (FAQ)",
    items: [
      {
        question: "What is a Korean Body Scrub?",
        answer: "A Korean Body Scrub, or *seshin*, is a traditional exfoliation treatment performed in Korean bathhouses. After soaking in hot water to soften the skin, a trained attendant uses textured mitts to vigorously scrub away dead skin cells, revealing smooth, renewed skin underneath. King Spa Chicago is the only destination in the region offering this authentic treatment.",
      },
      {
        question: "Is the Korean Body Scrub suitable for sensitive skin?",
        answer: "Our body scrubs are not typically recommended for those with sensitive skin because the vigorous scrubbing may cause irritation to those with highly sensitive skin.",
      },
      {
        question: "Do I have to be nude for a Korean Body Scrub?",
        answer: "Yes. As is traditional in Korean bathhouses, nudity is required for body scrub treatments to ensure thorough, complete exfoliation. Treatments are performed in gender-separated bathhouse areas by same-gender attendants, ensuring privacy and comfort.",
      },
      {
        question: "How often should I get a Korean Body Scrub?",
        answer: "For most guests, once every 4-6 weeks is ideal. This allows your skin time to naturally regenerate between treatments while maintaining the smooth, radiant results.",
      },
      {
        question: "Can a Korean Body Scrub help with dark spots or uneven skin tone?",
        answer: "Regular exfoliation can help improve skin texture and promote cell turnover, which may gradually improve the appearance of uneven skin tone. However, a Korean Body Scrub is not a medical treatment for hyperpigmentation.",
      },
      {
        question: "Is a Korean Body Scrub painful?",
        answer: "The scrub is vigorous and thorough, so you may feel some intensity—but it should not be painful. Most guests describe it as deeply satisfying, especially when they see the visible results. If the pressure is ever too much, simply let your attendant know.",
      },
      {
        question: "How should I prepare for a Korean Body Scrub?",
        answer: "Arrive with clean skin, free of lotions or oils. Avoid shaving or waxing for at least 24–48 hours before your treatment. Plan to soak in the hot tubs for up to 15 minutes before your scrub to soften your skin.",
      },
      {
        question: "What should I do after a Korean Body Scrub?",
        answer: "Your skin will be fresh and more receptive to hydration, so apply a good moisturizer after your treatment. Avoid harsh products, excessive sun exposure, or intense exercise for the rest of the day. Many guests continue enjoying our saunas and relaxation areas after their scrub.",
      },
      {
        question: "How do I book a Korean Body Scrub at King Spa Chicago?",
        answer: "Body scrub treatments are booked inside the locker rooms. After checking in and entering the bathhouse area, speak with a staff member who will help arrange your treatment time.",
      },
    ],
  },
  cta: {
    heading: "Ready to Experience the Difference?",
    text: "Discover why the Korean Body Scrub has been a cornerstone of wellness for centuries—and why King Spa Chicago is the only place in the region to experience it authentically.",
    button: { label: "VISIT King SPA", href: "/e-coupon/" },
  },
};
