import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const APP_DIR = path.join(ROOT, "src", "app");
const SRC_DIR = path.join(ROOT, "src");
const SITEMAP_PATH = path.join(APP_DIR, "sitemap.js");

const EXCLUDED_SITEMAP_ALIASES = new Set([
  "/home",
  "/feature",
  "/locations/ksa",
  "/locations/uae",
  "/locations/uk",
  "/locations/usa",
]);

function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

const errors = [];
const warnings = [];
const pageFiles = walk(APP_DIR).filter((f) => /page\.(js|jsx|ts|tsx)$/.test(f));
const validRoutes = new Set(
  pageFiles.map((f) => {
    let route = "/" + path.relative(APP_DIR, path.dirname(f)).replace(/\\/g, "/");
    if (route === "/.") route = "/";
    return route;
  })
);

const titleMap = new Map();
const descMap = new Map();

// 1. Page metadata & JSON-LD checks
for (const file of pageFiles) {
  const txt = fs.readFileSync(file, "utf8");
  const route = "/" + path.relative(APP_DIR, path.dirname(file)).replace(/\\/g, "/");
  const isDynamic = route.includes("[");

  const titleMatch = txt.match(/^\s*title:\s*(["'])([^"']+)\1/m);
  if (titleMatch) {
    const title = titleMatch[2];
    if (title.length > 60) {
      errors.push(`[Title > 60 chars] ${route} (${title.length}): "${title}"`);
    }
    if (!titleMap.has(title)) titleMap.set(title, []);
    titleMap.get(title).push(route);
  }

  // Scope metadata checks to `export const metadata` block when present
  const metaStart = txt.indexOf("export const metadata");
  const jsonLdStart = txt.indexOf("const jsonLd");
  const metaBlock =
    metaStart !== -1
      ? txt.slice(metaStart, jsonLdStart > metaStart ? jsonLdStart : undefined)
      : txt;

  // Meta description length & uniqueness
  const descMatch = metaBlock.match(/^\s*description:\s*(?:\r?\n\s*)?(["'])([^"']+)\1/m);
  if (descMatch) {
    const desc = descMatch[2];
    if (desc.length < 120 || desc.length > 160) {
      warnings.push(`[Meta Description Length] ${route} (${desc.length} chars, target 120-160)`);
    }
    if (!descMap.has(desc)) descMap.set(desc, []);
    descMap.get(desc).push(route);
  }

  // Canonical & openGraph.url trailing slash check (ignore image URLs with file extensions)
  const canonMatch = metaBlock.match(/canonical:\s*(["'])(https:\/\/[^"']+)\1/);
  if (canonMatch && !canonMatch[2].endsWith("/")) {
    errors.push(`[Canonical Missing Trailing Slash] ${route} -> ${canonMatch[2]}`);
  }
  const ogUrlMatch = metaBlock.match(/openGraph:\s*\{[\s\S]*?\n\s*url:\s*(["'])(https:\/\/[^"']+)\1/);
  if (ogUrlMatch && !ogUrlMatch[2].endsWith("/") && !/\.[a-z0-9]+$/i.test(ogUrlMatch[2])) {
    errors.push(`[openGraph.url Missing Trailing Slash] ${route} -> ${ogUrlMatch[2]}`);
  }

  // VideoObject must include uploadDate
  if (txt.includes("VideoObject") && !txt.includes("uploadDate")) {
    errors.push(`[VideoObject Missing uploadDate] ${route}`);
  }

  if ((route.startsWith("/features/") || route.startsWith("/solutions/")) && !isDynamic) {
    if (!txt.includes("WebPage")) {
      errors.push(`[Missing WebPage] ${route}`);
    }
    if (!txt.includes("SoftwareApplication")) {
      warnings.push(`[Missing SoftwareApplication] ${route}`);
    }
    if (!txt.includes("BreadcrumbList")) {
      errors.push(`[Missing BreadcrumbList] ${route}`);
    }
    if (!txt.includes("FAQPage")) {
      errors.push(`[Missing FAQPage] ${route}`);
    }
  }

  // Non-www canonical/JSON-LD URL check
  if (/https?:\/\/garagesaarthi\.com/.test(txt)) {
    errors.push(`[Non-www URL] ${route} contains https://garagesaarthi.com (use https://www.garagesaarthi.com)`);
  }

  // Validate BreadcrumbList itemListElement entries are all ListItem with position, name, and item
  const blIdx = txt.indexOf("BreadcrumbList");
  if (blIdx !== -1) {
    const ileMatch = txt.slice(blIdx).match(/["']?itemListElement["']?\s*:\s*\[/);
    if (ileMatch) {
      let i = blIdx + ileMatch.index + ileMatch[0].length;
      const startArr = i;
      let depth = 1;
      while (i < txt.length && depth > 0) {
        if (txt[i] === "[") depth++;
        else if (txt[i] === "]") depth--;
        i++;
      }
      const arr = txt.slice(startArr, i - 1);
      let objDepth = 0;
      let objStart = -1;
      const positions = new Set();
      for (let j = 0; j < arr.length; j++) {
        if (arr[j] === "{") {
          if (objDepth === 0) objStart = j;
          objDepth++;
        } else if (arr[j] === "}") {
          objDepth--;
          if (objDepth === 0 && objStart !== -1) {
            const obj = arr.slice(objStart, j + 1);
            if (!/["']@type["']\s*:\s*["']ListItem["']/.test(obj)) {
              errors.push(`[Invalid BreadcrumbList Item] ${route} contains non-ListItem object in itemListElement`);
            }
            const posMatch = obj.match(/["']?position["']?\s*:\s*(\d+)/);
            if (!posMatch) {
              errors.push(`[BreadcrumbList Missing position] ${route}`);
            } else if (positions.has(posMatch[1])) {
              errors.push(`[BreadcrumbList Duplicate position] ${route} position ${posMatch[1]}`);
            } else {
              positions.add(posMatch[1]);
            }
            if (!/["']?name["']?\s*:/.test(obj)) {
              errors.push(`[BreadcrumbList Missing name] ${route}`);
            }
            if (!/["']?item["']?\s*:/.test(obj)) {
              errors.push(`[BreadcrumbList Missing item] ${route}`);
            }
            objStart = -1;
          }
        }
      }
    }
  }
}

for (const [title, routes] of titleMap.entries()) {
  if (routes.length > 1) {
    errors.push(`[Duplicate Title] "${title}" on: ${routes.join(", ")}`);
  }
}

for (const [desc, routes] of descMap.entries()) {
  if (routes.length > 1) {
    errors.push(`[Duplicate Description] "${desc.slice(0, 50)}..." on: ${routes.join(", ")}`);
  }
}

// 2. Internal href check across src/
const srcFiles = walk(SRC_DIR).filter((f) => /\.(js|jsx|ts|tsx)$/.test(f));
for (const file of srcFiles) {
  const txt = fs.readFileSync(file, "utf8");
  const lines = txt.split(/\r?\n/);
  lines.forEach((line, idx) => {
    const re = /(?:href|to)\s*[:=]\s*["'](\/[^"'#?{}]*)/g;
    let match;
    while ((match = re.exec(line)) !== null) {
      const target = match[1].replace(/\/+$/, "") || "/";
      if (
        target.startsWith("/_next") ||
        target.startsWith("/api") ||
        /\.[a-z0-9]+$/i.test(target)
      ) {
        continue;
      }
      if (!validRoutes.has(target)) {
        errors.push(`[Broken Internal Link] ${path.relative(ROOT, file)}:${idx + 1} -> ${match[1]}`);
      }
    }
  });
}

// 3. Image alt attribute check across src/
for (const file of srcFiles) {
  const txt = fs.readFileSync(file, "utf8");
  const imgRe = /<(?:img|Image)\b([^>]*?)>/gs;
  let imgMatch;
  while ((imgMatch = imgRe.exec(txt)) !== null) {
    const attrs = imgMatch[1];
    const isTrackingPixel = /height\s*=\s*["']1["']/.test(attrs) && /width\s*=\s*["']1["']/.test(attrs);
    const hasAlt = /\balt\s*=/.test(attrs);
    const hasEmptyAlt = /\balt\s*=\s*(?:""|''|\{\s*(?:""|'')\s*\})/.test(attrs);
    if (!hasAlt || (hasEmptyAlt && !isTrackingPixel)) {
      const lineNum = txt.slice(0, imgMatch.index).split(/\r?\n/).length;
      errors.push(`[Missing/Empty Image Alt] ${path.relative(ROOT, file)}:${lineNum}`);
    }
  }
}

// 4. Sitemap duplicate, trailing-slash & alias check
const sitemapTxt = fs.readFileSync(SITEMAP_PATH, "utf8");
const smUrls = [];
const smRe = /\$\{baseUrl\}(\/[^"'`]*)/g;
let smMatch;
while ((smMatch = smRe.exec(sitemapTxt)) !== null) {
  const rawPath = smMatch[1];
  if (rawPath !== "/" && !rawPath.endsWith("/") && !/\.[a-z0-9]+$/i.test(rawPath)) {
    errors.push(`[Sitemap Missing Trailing Slash] ${rawPath}`);
  }
  const normalized = rawPath.replace(/\/+$/, "") || "/";
  smUrls.push(normalized);
  if (EXCLUDED_SITEMAP_ALIASES.has(normalized)) {
    errors.push(`[Alias in Sitemap] ${rawPath} should not be in sitemap.js`);
  }
}
const seenSm = new Set();
for (const u of smUrls) {
  if (seenSm.has(u)) {
    errors.push(`[Duplicate Sitemap Entry] ${u}`);
  }
  seenSm.add(u);
}

// 5. robots.txt hygiene check
const ROBOTS_PATH = path.join(ROOT, "public", "robots.txt");
if (fs.existsSync(ROBOTS_PATH)) {
  const robotsTxt = fs.readFileSync(ROBOTS_PATH, "utf8");
  if (!robotsTxt.includes("Sitemap: https://www.garagesaarthi.com/sitemap.xml")) {
    errors.push("[robots.txt] Missing Sitemap: https://www.garagesaarthi.com/sitemap.xml");
  }
  if (/Content-Signal/i.test(robotsTxt)) {
    errors.push("[robots.txt] Contains Content-Signal (disable Cloudflare Bot Preference Sync)");
  }
}

if (warnings.length > 0) {
  console.warn(`\nSEO Audit WARNINGS (${warnings.length}):`);
  for (const w of warnings) console.warn(` - ${w}`);
}

if (errors.length > 0) {
  console.error(`\nSEO Audit FAILED (${errors.length} issue(s)):\n`);
  for (const err of errors) console.error(` - ${err}`);
  process.exit(1);
}

console.log(
  `SEO Audit PASSED: ${pageFiles.length} pages, ${smUrls.length} unique sitemap entries, 0 broken links, 0 duplicate/long titles, 0 missing image alts.`
);
