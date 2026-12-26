// Writes /vercel.json from public/.htaccess, so old WordPress addresses forward on Vercel as they do on
// SiteGround. Run it after changing public/.htaccess:  node scripts/vercel-config.mjs
// `node scripts/vercel-config.mjs --check` (in the deploy workflow) fails when vercel.json is out of date.
// Not carried over: addresses that answer 410 Gone on SiteGround answer 404 on Vercel, or show the home page
// when they are only a query (/?s=, /?feed=).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const TARGET = String.raw`https:\/\/%\{HTTP_HOST\}(\/\S*)`;

export function buildConfig(htaccess = readFileSync(`${root}public/.htaccess`, "utf8")) {
  const lines = htaccess.split("\n").map((l) => l.trim());
  const redirects = [];
  const unread = [];

  lines.forEach((line, i) => {
    if (!/^RewriteRule .*%\{HTTP_HOST\}\/\S* \[R=301/.test(line)) return;

    // ?p=, ?page_id=, ?author= and ?cat= links on / and /index.php.
    const query = lines[i - 1].match(/^RewriteCond %\{QUERY_STRING\} \(\?:\^\|&\)(\(\?:page_id\|p\)|author|cat)=(\d+)\(\?:&\|\$\)$/);
    const home = line.match(new RegExp(String.raw`^RewriteRule \^\(\?:index\\\.php\)\?\$ ${TARGET} \[R=301,L,QSD\]$`));
    if (query && home) {
      for (const key of query[1].startsWith("(") ? ["p", "page_id"] : [query[1]])
        for (const source of ["/", "/index.php"])
          // Vercel keeps the ?p= on the new address, so /?p=<home page> would redirect to itself forever. It shows the home page as it is.
          if (source !== home[1]) redirects.push({ source, has: [{ type: "query", key, value: query[2] }], destination: home[1], permanent: true });
      return;
    }

    // ^old/?$ -> /new/
    const page = line.match(new RegExp(String.raw`^RewriteRule \^([a-z0-9/_-]+)\/\?\$ ${TARGET} \[R=301,L,NC\]$`));
    if (page) return void redirects.push({ source: `/${page[1]}/`, destination: page[2], permanent: true });

    // A photo in every WordPress size: name(-scaled)(-e123)(-300x200).ext
    const photo = line.match(new RegExp(String.raw`^RewriteRule \^(wp-content\/uploads\/\S+?)\(\?:-scaled\)\?\(\?:-e\\d\+\)\?\(\?:-\\d\+x\\d\+\)\?\\\.([a-z]+)\$ ${TARGET} \[R=301,L,NC\]$`));
    if (photo) {
      const name = photo[1].replace("[^/]+", ":any([^/]+)").replace(/\\([^\w])/g, "$1");
      return void redirects.push({ source: `/${name}:size((?:-scaled)?(?:-e\\d+)?(?:-\\d+x\\d+)?).${photo[2]}`, destination: photo[3], permanent: true });
    }

    // Handled below, or by Next.js (the missing slash).
    if (!line.startsWith("RewriteRule ^(?:sitemap_index|wp-sitemap") && !line.startsWith("RewriteRule ^(.*[^/])$")) unread.push(line);
  });
  if (unread.length) throw new Error(`public/.htaccess has redirects this script can't read:\n${unread.join("\n")}`);

  redirects.push(
    { source: "/index.php", destination: "/", permanent: true },
    { source: "/:map(sitemap_index|wp-sitemap|wp-sitemap-[a-z0-9_-]+).xml", destination: "/sitemap.xml", permanent: true },
  );

  return {
    $schema: "https://openapi.vercel.sh/vercel.json",
    redirects,
    headers: [
      // Previews and the vercel.app address are kept out of search results.
      { source: "/(.*)", has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ],
  };
}

export const configText = () => JSON.stringify(buildConfig(), null, 2) + "\n";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--check")) {
    if (readFileSync(`${root}vercel.json`, "utf8") !== configText()) {
      console.error("vercel.json is out of date with public/.htaccess: run `node scripts/vercel-config.mjs` and commit it.");
      process.exit(1);
    }
  } else {
    writeFileSync(`${root}vercel.json`, configText());
    console.log(`vercel.json: ${buildConfig().redirects.length} redirects`);
  }
}
