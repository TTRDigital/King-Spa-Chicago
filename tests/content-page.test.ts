// Pages written in TTR OS (TTR-3984): the engine's section is /korean-spa/<page>/, and the bare /korean-spa/ has no page, so it is never in the sitemap or a breadcrumb.
// Run: npm test. The built site is checked too, when it has been built (out/): no link anywhere points at the bare section.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { isContentPath, contentBreadcrumbs, contentSitemapPaths, ENGINE_SECTION } from "../lib/data/contentPage.ts";

const BARE = `/${ENGINE_SECTION}/`;

test("addresses: /korean-spa/<page>/ is a page address; the bare section and other shapes are not", () => {
  assert.equal(isContentPath("/korean-spa/cold-plunge/"), true);
  for (const p of [BARE, "/korean-spa", "/korean-spa/cold-plunge", "/cold-plunge/", "/korean-spa/a/b/", "/Korean-Spa/x/", "/korean-spa//", "//x/y/"]) assert.equal(isContentPath(p), false, p);
});

test("the breadcrumb is Home then the page, never the bare section", () => {
  const crumbs = contentBreadcrumbs({ title: "Cold Plunge", path: "/korean-spa/cold-plunge/" });
  assert.deepEqual(crumbs, [{ name: "Home", path: "/" }, { name: "Cold Plunge", path: "/korean-spa/cold-plunge/" }]);
  assert.ok(!crumbs.some((c) => c.path === BARE));
});

test("the sitemap lists full page addresses only: never the bare section, never a post's address twice", () => {
  const pages = [{ path: "/korean-spa/cold-plunge/" }, { path: "/korean-spa/steam-room/" }, { path: BARE }, { path: "/korean-spa/cold-plunge/" }, { path: "/uncategorized/a-post/" }];
  assert.deepEqual(contentSitemapPaths(pages, ["/uncategorized/a-post/"]), ["/korean-spa/cold-plunge/", "/korean-spa/steam-room/"]);
});

const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p]; });
test("the built site never links the bare section, and its sitemap never lists it", { skip: !existsSync("out/sitemap.xml") && "not built (npm run build first)" }, () => {
  assert.ok(!/<loc>[^<]*\/korean-spa\/<\/loc>/.test(readFileSync("out/sitemap.xml", "utf8")), "sitemap lists the bare section");
  for (const f of files("out").filter((x) => x.endsWith(".html"))) {
    const html = readFileSync(f, "utf8");
    assert.ok(!/href="(https:\/\/chi\.kingspa\.com)?\/korean-spa\/?"/.test(html), `${f} links the bare section`);
    assert.ok(!/"item":"[^"]*\/korean-spa\/"/.test(html), `${f} has the bare section in its breadcrumb data`);
  }
});
