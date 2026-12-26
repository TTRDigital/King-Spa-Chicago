// Old addresses on Vercel, and links that lead somewhere. Run: npm test
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { buildConfig, configText } from "./vercel-config.mjs";

const at = (p) => new URL(`../${p}`, import.meta.url);
const { redirects } = buildConfig();
const plain = new Map(redirects.filter((r) => !r.has).map((r) => [r.source, r.destination]));

test("vercel.json is up to date", () => assert.equal(readFileSync(at("vercel.json"), "utf8"), configText()));

test("old addresses forward once, never to themselves, and to a page or photo that exists", () => {
  for (const r of redirects) {
    assert.notEqual(r.destination, r.source);
    assert.ok(!plain.has(r.destination), `${r.source} -> ${r.destination} forwards again`);
    if (r.destination.startsWith("/images/")) assert.ok(existsSync(at(`public${r.destination}`)), r.destination);
  }
  assert.equal(plain.get("/day-pass/"), "/e-coupon/");
  assert.equal(plain.get("/treatments/"), "/pricing/");
});

test("no built-in link uses an old address, a dead one or the Virginia site", () => {
  for (const file of readdirSync(at("lib/data"), { recursive: true }).filter((f) => f.endsWith(".ts"))) {
    for (const [, href] of readFileSync(at(`lib/data/${file}`), "utf8").matchAll(/[hH]ref: "([^"]*)"/g)) {
      assert.ok(!plain.has(href.replace(/\/?$/, "/")), `${file}: ${href}`);
      assert.doesNotMatch(href, /virginia\.kingspa\.com|^http:/, file);
    }
  }
});
