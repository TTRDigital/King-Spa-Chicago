/*
 * Site-wide content: header menu, footer, contact details, popups and the
 * third-party widgets the old site used. Copied from chi.kingspa.com as it is
 * (including the footer phone link, which dials 703-957-3010 on the old site).
 * Edited in /cms > Site settings.
 */
import { images } from "./images.ts";

export const siteSettings = {
  name: "King Spa Chicago",
  legalName: "King Spa & Sauna",
  logo: images.logo,
  phoneDisplay: "(847) 972-2540",
  phoneHref: "tel:+18479722540",
  email: "service@kingspa.com",
  street: "809 Civic Center Dr.",
  city: "Niles",
  region: "IL",
  postalCode: "60714",
  latitude: 42.022397404923915,
  longitude: -87.79994815312438,
  /** Opening hours for schema: open around the clock (entry is closed 2am-6am). */
  hoursSchema: "Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59",
  header: {
    menu: [
      { label: "About", href: "/about/", children: [
        { label: "First-Time Guide", href: "/first-time-guide/" },
        { label: "Contact", href: "/contact/" },
      ] },
      { label: "sauna rooms", href: "/sauna-healing-rooms/", children: [] },
      { label: "Services", href: "#", children: [
        { label: "Body Scrub", href: "/body-scrub/" },
        { label: "Massage Therapy", href: "/massagetherapy/" },
        { label: "Facials", href: "/facials/" },
        { label: "V-Steam", href: "/v-steam/" },
      ] },
      { label: "Pricing", href: "/pricing/", children: [] },
      { label: "Gift Cards", href: "https://store.kingspa.com/chicago/chicago-gift-card.html", children: [] },
      { label: "Blog", href: "/blog/", children: [] },
      { label: "rewards", href: "/reward/", children: [] },
    ],
    /** Shown as the last item of the phone menu (the desktop shows the button instead). */
    button: { label: "E-Coupon", href: "/e-coupon/" },
  },
  footer: {
    social: [
      { label: "Facebook-square", href: "https://www.facebook.com/KingSpaSaunaNiles" },
      { label: "Instagram", href: "https://www.instagram.com/kingspachicago/?hl=en" },
      { label: "Youtube", href: "https://www.youtube.com/@kingspa3317" },
    ],
    columns: [
      { heading: "ABOUT", headingHref: "/about-us/", links: [
        { label: "(847) 972-2540", href: "tel:8479722540" },
        { label: "Contact Us", href: "/contact/" },
      ] },
      { heading: "EXPLORE", headingHref: "/explore/", links: [
        { label: "First time guide", href: "/first-time-guide/" },
        { label: "Sauna Healing", href: "/sauna-healing-rooms/" },
        { label: "Blogs", href: "/blog/" },
      ] },
      { heading: "TREATMENTS", headingHref: "/treatments/", links: [
        { label: "Facial", href: "/facials/" },
        { label: "Massage Therapy", href: "/massagetherapy/" },
        { label: "Body Scrubs", href: "/body-scrub/" },
        { label: "V-Steam Treatment", href: "/v-steam/" },
      ] },
    ],
    openingHoursToggle: "OPENING HOURS",
    hoursHeading: "HOURS",
    hoursHeadingHref: "/treatments/",
    hours: "Everyday 24/7",
    addressHeading: "ADDRESS",
    addressHeadingHref: "/treatments/",
    address: "809 Civic Center Dr. Niles, IL 60714",
    /** Above the copyright, as on live: the gift card pickup rules (**bold** as there). The first line is the heading, in bold. */
    giftCardPickup: [
      "**IMPORTANT: GIFT CARD PICKUP REQUIREMENTS**",
      "The name and address on the ID presented at pickup must match the billing or shipping address listed on the order.",
      "If you are purchasing a gift card as a gift, please enter the recipient’s address as the **shipping address** during checkout.",
      "**A valid government-issued photo ID is required to pick up all gift cards.**",
      "If the address on the ID does not match the billing or shipping address on the order, we will be unable to release the gift card.",
      "Thank you for your understanding and cooperation.",
    ],
    copyright: "Copyright © King Spa & Sauna. All Rights Reserved\nBlog | Sitemap | Policies | Terms & Conditions",
    creditLabel: "WEBSITE BY",
    credit: { label: "TTR Digital Marketing", href: "https://ttrdigitalmarketing.com/" },
  },
  /** The Fall Sale popup: opens 2 seconds after each page loads, until "showUntil" (inclusive). */
  promoPopup: {
    enabled: true,
    showUntil: "2026-10-29",
    image: images.fallSaleBanner,
    href: "/fall-sale/",
  },
  /** Elfsight Google Reviews widgets, embedded as on the old site. */
  reviews: {
    homeWidgetId: "3e17ac02-8cbb-44f4-81ec-6735942ced98",
    pagesWidgetId: "447724ab-4d06-4268-907b-3e451b81fd76",
  },
  /** Google Maps embed: King Spa & Sauna's own Google listing (name, rating and reviews on the map card). */
  maps: {
    place: "https://maps.google.com/maps?q=King%20Spa%20%26%20Sauna%2C%20809%20Civic%20Center%20Dr%2C%20Niles%2C%20IL%2060714&t=m&z=15&output=embed&iwloc=near",
  },
};

export type SiteSettings = typeof siteSettings;
