// The e-coupon form on Vercel: it never says "sent" unless the webhook took the sign-up. Run: npm test
import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import test from "node:test";
import { NOT_SENT } from "./lead-options.ts";
import { handleLead, sameSite, tooMany } from "./lead.ts";

const guest = { form: "e-coupon", name: "Test Guest Smith", email: "guest@example.com", visitors: 2, visit_date: "05/01/2027", website_url: "", elapsed_ms: 9000, page_url: "https://chi.kingspa.com/e-coupon/", utm_source: "gbp" };
console.error = () => {};

/** A stand-in webhook that answers with the given statuses in turn. */
async function withWebhook(statuses: number[], run: (url: string, got: Record<string, unknown>[]) => Promise<void>) {
  const got: Record<string, unknown>[] = [];
  const server = createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c)).on("end", () => {
      got.push(raw ? JSON.parse(raw) : {});
      res.writeHead(statuses[Math.min(got.length, statuses.length) - 1], { Location: "/hook" }).end("{}");
    });
  }).listen(0, "127.0.0.1");
  await new Promise((r) => server.once("listening", r));
  try {
    await run(`http://127.0.0.1:${(server.address() as AddressInfo).port}/hook`, got);
  } finally {
    server.close();
  }
}

test("without the setting, or with a bad one, the guest is told that nothing was sent", async () => {
  for (const GHL_WEBHOOK_URL of [undefined, "", "http://example.com/hook"]) {
    assert.deepEqual(await handleLead(guest, { GHL_WEBHOOK_URL }), { status: 503, body: { ok: false, error: NOT_SENT } });
  }
});

test("a sign-up reaches the webhook with the fields the automation reads", () =>
  withWebhook([200], async (url, got) => {
    assert.deepEqual(await handleLead(guest, { GHL_WEBHOOK_URL: url }), { status: 200, body: { ok: true } });
    const { submitted_at, ...rest } = got[0];
    assert.ok(Date.parse(String(submitted_at)));
    assert.deepEqual(rest, {
      source: "Website e-coupon form", form: "e-coupon", name: "Test Guest Smith", first_name: "Test", last_name: "Guest Smith", email: "guest@example.com",
      number_of_visitors: 2, visiting_date: "05/01/2027", tags: ["website-lead", "e-coupon-45"], spam_check: "ok", page_url: "https://chi.kingspa.com/e-coupon/",
      landing_page: "", referrer: "", utm_source: "gbp", utm_medium: "", utm_campaign: "", utm_term: "", utm_content: "", gclid: "", fbclid: "",
    });
  }));

test("one retry after a server error, none after a refusal, and an error either way", async () => {
  await withWebhook([500, 200], async (url, got) => {
    assert.equal((await handleLead(guest, { GHL_WEBHOOK_URL: url })).status, 200);
    assert.equal(got.length, 2);
  });
  // A moved address would be followed as an empty GET, whose 200 delivers nothing.
  await withWebhook([302, 200], async (url, got) => {
    assert.equal((await handleLead(guest, { GHL_WEBHOOK_URL: url })).status, 502);
    assert.equal(got.length, 1);
  });
  await withWebhook([404], async (url, got) => {
    assert.deepEqual(await handleLead(guest, { GHL_WEBHOOK_URL: url }), { status: 502, body: { ok: false, error: NOT_SENT } });
    assert.equal(got.length, 1);
  });
});

test("one spam sign is delivered with a tag; both are refused with an error, not a thank-you", () =>
  withWebhook([200], async (url, got) => {
    const env = { GHL_WEBHOOK_URL: url };
    assert.equal((await handleLead({ ...guest, website_url: "autofill" }, env)).status, 200);
    assert.equal((await handleLead({ ...guest, elapsed_ms: 900 }, env)).status, 200);
    assert.deepEqual(got.map((g) => g.tags), Array(2).fill(["website-lead", "e-coupon-45", "suspected-spam"]));
    assert.deepEqual(await handleLead({ ...guest, website_url: "x", elapsed_ms: 900 }, env), { status: 400, body: { ok: false, error: NOT_SENT } });
    assert.equal(got.length, 2);
  }));

test("missing or wrong fields are named", async () => {
  assert.deepEqual((await handleLead({})).body.fields, { email: "This field is required", visitors: "This field is required" });
  assert.deepEqual((await handleLead({ email: "nobody", visitors: "0" })).body.fields, { email: "Please enter a valid email address.", visitors: "Please enter a valid number." });
  for (const bad of [null, [], "x"]) assert.equal((await handleLead(bad)).status, 400);
});

test("only the site itself can post, ten times in ten minutes", () => {
  const h = (o: Record<string, string>) => new Headers(o);
  assert.ok(sameSite(h({ origin: "https://chi.kingspa.com", host: "internal" })));
  assert.ok(sameSite(h({ origin: "https://x.vercel.app", host: "x.vercel.app" })));
  assert.ok(!sameSite(h({ origin: "https://evil.example", host: "chi.kingspa.com" })));
  for (let i = 0; i < 10; i++) assert.ok(!tooMany("192.0.2.1", 1000));
  assert.ok(tooMany("192.0.2.1", 1000));
  assert.ok(!tooMany("192.0.2.1", 1000 + 11 * 60_000));
});
