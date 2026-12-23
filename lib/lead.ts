/*
 * The e-coupon sign-up on Vercel (app/api/lead.php/route.vercel.ts). On SiteGround public/api/lead.php does the same:
 * same rules, same payload, keep them in sync. It hands the sign-up to the GoHighLevel inbound webhook in
 * GHL_WEBHOOK_URL, where an automation e-mails the coupon. Nothing a guest wrote is logged.
 */
import { attributionKeys, MIN_FILL_MS, NOT_SENT } from "./lead-options.ts";

export type LeadAnswer = { status: number; body: { ok: boolean; error?: string; fields?: Record<string, string> } };

const fail = (status: number, error: string, fields?: Record<string, string>): LeadAnswer => ({ status, body: { ok: false, error, ...(fields ? { fields } : {}) } });

/** Same-site posts only: from the real site, or from the address the form was sent to (previews, local tests). */
export function sameSite(headers: Headers) {
  const from = headers.get("origin");
  if (!from) return true;
  try {
    return ["chi.kingspa.com", headers.get("x-forwarded-host"), headers.get("host")].includes(new URL(from).host);
  } catch {
    return false;
  }
}

const WINDOW_MS = 10 * 60_000;
const LIMIT = 10;
const hits = new Map<string, number[]>();

/** Best effort (each server instance counts for itself): ten requests in ten minutes from one connection. */
export function tooMany(ip: string, now = Date.now()) {
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  const recent = [...(hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS), now];
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function handleLead(input: unknown, env: Record<string, string | undefined> = process.env): Promise<LeadAnswer> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) return fail(400, "Invalid request.");
  const data = input as Record<string, unknown>;
  const text = (key: string, max: number) => {
    const v = data[key];
    return typeof v === "string" || Number.isInteger(v) ? String(v).trim().slice(0, max) : "";
  };

  const name = text("name", 120);
  const email = text("email", 200);
  const visitors = text("visitors", 6);
  const fields: Record<string, string> = {};
  // The coupon can only go out by e-mail, so a sign-up without an address could never be answered.
  if (!email) fields.email = "This field is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = "Please enter a valid email address.";
  if (!visitors) fields.visitors = "This field is required";
  else if (!/^[1-9]\d{0,3}$/.test(visitors)) fields.visitors = "Please enter a valid number.";
  if (Object.keys(fields).length) return fail(422, "Please check the form.", fields);

  // Refused only when both signs agree (hidden field filled AND faster than a person can type). One alone can be
  // autofill or a fast typist: that request is delivered with a tag. A refusal is an error, never a thank-you.
  const trapFilled = text("website_url", 200) !== "";
  const elapsed = Number.isInteger(data.elapsed_ms) ? (data.elapsed_ms as number) : null;
  const tooFast = elapsed !== null && elapsed < MIN_FILL_MS;
  if (trapFilled && tooFast) return fail(400, NOT_SENT);
  const spamCheck = trapFilled ? "suspect: hidden field filled" : tooFast ? `suspect: sent in ${elapsed} ms` : "ok";

  const webhook = env.GHL_WEBHOOK_URL?.trim().replace(/^["']|["']$/g, "").trim() ?? "";
  // https only; plain http is allowed for a local test webhook.
  if (!/^https:\/\//.test(webhook) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(webhook)) {
    console.error(`[lead] GHL_WEBHOOK_URL is ${webhook ? "not an https address" : "not set"} in Vercel: the request was NOT sent.`);
    return fail(503, NOT_SENT);
  }

  const [first = "", ...rest] = name.split(/\s+/);
  const body = JSON.stringify({
    source: "Website e-coupon form",
    form: "e-coupon",
    submitted_at: new Date().toISOString(),
    name,
    first_name: first,
    last_name: rest.join(" "),
    email,
    number_of_visitors: Number(visitors),
    visiting_date: text("visit_date", 40),
    tags: ["website-lead", "e-coupon-45", ...(spamCheck === "ok" ? [] : ["suspected-spam"])],
    spam_check: spamCheck,
    ...Object.fromEntries(["page_url", "landing_page", "referrer", ...attributionKeys].map((key) => [key, text(key, 1000)])),
  });

  // One retry for rate limits, server errors and network failures.
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 600));
    let status = 0;
    try {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body, redirect: "manual", signal: AbortSignal.timeout(8000), cache: "no-store" });
      if (res.ok) return { status: 200, body: { ok: true } };
      status = res.status;
    } catch {
      /* network failure: status 0 */
    }
    console.error(`[lead] GoHighLevel webhook answered ${status || "nothing"}`);
    if (status !== 0 && status !== 429 && status < 500) break;
  }
  return fail(502, NOT_SENT);
}
