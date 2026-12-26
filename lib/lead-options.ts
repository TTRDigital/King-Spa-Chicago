/* Constants for the e-coupon form. lib/lead.ts (Vercel) and public/api/lead.php (SiteGround) check them. */

export const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

export const ATTRIBUTION_STORAGE_KEY = "ks_attribution";

/** Minimum time a human needs to fill the form. Faster submits are treated as suspect. */
export const MIN_FILL_MS = 2500;

/** Shown whenever a sign-up did not reach GoHighLevel. */
export const NOT_SENT = "Sorry, your request was not sent. Please try again later or call (847) 972-2540.";

/** Shown when the page's scripts take long after a press on the button (lib/early-form.ts). */
export const NOT_SENT_YET = "Your request has not been sent yet. Please call (847)\u00a0972-2540.";

/** Shown when the browser runs no scripts at all. */
export const NEEDS_SCRIPT = "This form needs JavaScript, which is off in your browser. Please call (847)\u00a0972-2540.";
