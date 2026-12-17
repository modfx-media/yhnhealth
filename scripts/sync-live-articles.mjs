/**
 * Pull published articles from https://yhnhealth.com that are not already
 * in lib/articlesData.ts, and refresh that imported set on every run.
 *
 * Network failures exit 0 so `npm run dev` / `npm run build` still start.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ORIGIN = "https://yhnhealth.com";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTICLES_FILE = path.join(ROOT, "lib/articlesData.ts");
const OUT_FILE = path.join(ROOT, "lib/liveArticles.generated.ts");
const STAMP_FILE = path.join(ROOT, "lib/liveArticles.stamp.json");
const IMAGE_DIR = path.join(ROOT, "public/images/articles");

const CATEGORIES = [
  "About Chiropractic Care",
  "Common Conditions Treated",
  "Functional Medicine",
  "Health & Wellness",
  "Therapies & Techniques",
  "Newsletter Library",
  "Wellness4Kids",
];

const MONTHS =
  "January|February|March|April|May|June|July|August|September|October|November|December";

function decode(value) {
  return value
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#x27;|&apos;/gi, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&hellip;/g, "...")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function inlineText(html) {
  const withLinks = html.replace(
    /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi,
    (_, href, label) => {
      const text = decode(label.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
      let target = decode(href);
      if (target.startsWith(ORIGIN)) target = target.slice(ORIGIN.length) || "/";
      if (!text || !target) return text;
      return `[${text}](${target})`;
    },
  );
  return decode(withLinks.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function topLevel(html) {
  const elements = [];
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt === -1) break;
    if (html.startsWith("</", lt) || html.startsWith("<!", lt)) {
      i = lt + 1;
      continue;
    }
    const open = html.slice(lt).match(/^<([a-zA-Z0-9]+)/);
    if (!open) {
      i = lt + 1;
      continue;
    }
    const tag = open[1].toLowerCase();
    const voidTag = new Set(["br", "img", "hr", "input", "source", "wbr"]);
    const openEnd = html.indexOf(">", lt);
    if (openEnd === -1) break;
    if (voidTag.has(tag) || html[openEnd - 1] === "/") {
      elements.push({ tag, html: html.slice(lt, openEnd + 1) });
      i = openEnd + 1;
      continue;
    }
    let depth = 1;
    let j = openEnd + 1;
    const openRe = new RegExp(`<${tag}(?=[\\s>/])`, "gi");
    const closeRe = new RegExp(`</${tag}>`, "gi");
    while (depth > 0 && j < html.length) {
      openRe.lastIndex = j;
      closeRe.lastIndex = j;
      const nextOpen = openRe.exec(html);
      const nextClose = closeRe.exec(html);
      if (!nextClose) {
        j = html.length;
        break;
      }
      if (nextOpen && nextOpen.index < nextClose.index) {
        depth += 1;
        j = nextOpen.index + nextOpen[0].length;
      } else {
        depth -= 1;
        j = nextClose.index + nextClose[0].length;
      }
    }
    elements.push({ tag, html: html.slice(lt, j) });
    i = j;
  }
  return elements;
}

function innerHtml(elementHtml) {
  const openEnd = elementHtml.indexOf(">");
  const close = elementHtml.lastIndexOf("</");
  if (openEnd === -1 || close === -1 || close < openEnd) return "";
  return elementHtml.slice(openEnd + 1, close);
}

function blocksFromArticle(articleHtml) {
  const wrap = articleHtml.match(/<div class="space-y-5[^"]*"[^>]*>/i);
  const source = wrap ? innerHtml(articleHtml.slice(articleHtml.indexOf(wrap[0]))) : articleHtml;
  const blocks = [];
  for (const el of topLevel(source)) {
    if (el.tag === "h2" || el.tag === "h3") {
      const text = inlineText(innerHtml(el.html));
      if (text) blocks.push({ type: el.tag, text });
    } else if (el.tag === "p") {
      const text = inlineText(innerHtml(el.html));
      if (text) blocks.push({ type: "p", text });
    } else if (el.tag === "ul" || el.tag === "ol") {
      const items = [...el.html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
        .map((match) => inlineText(match[1]))
        .filter(Boolean);
      if (items.length) blocks.push({ type: "list", items });
    } else if (el.tag === "blockquote" || el.tag === "figure") {
      const quote = el.html.match(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/i);
      const text = inlineText(quote ? quote[1] : innerHtml(el.html)).replace(/^["“]|["”]$/g, "");
      const citeMatch = el.html.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i);
      const cite = citeMatch ? inlineText(citeMatch[1]).replace(/^[-\s]+/, "") : "";
      if (text) blocks.push(cite ? { type: "quote", text, cite } : { type: "quote", text });
    } else if (el.tag === "aside") {
      const paragraphs = [...el.html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) =>
        inlineText(match[1]),
      );
      const title = paragraphs[0] || "Note";
      const text = paragraphs.slice(1).join(" ");
      if (text) blocks.push({ type: "callout", title, text });
    }
  }
  return blocks;
}

function metaContent(html, key) {
  const pattern = new RegExp(
    `<meta[^>]+(?:name|property)="${key}"[^>]+content="([^"]*)"|<meta[^>]+content="([^"]*)"[^>]+(?:name|property)="${key}"`,
    "i",
  );
  const match = html.match(pattern);
  return decode((match?.[1] || match?.[2] || "").trim());
}

export function articleFromHtml(slug, html) {
  const articleStart = html.indexOf('<article class="lg:col-span-8"');
  if (articleStart === -1) throw new Error("article body not found");
  const articleEnd = html.indexOf("</article>", articleStart);
  const articleHtml = html.slice(articleStart, articleEnd);
  const body = blocksFromArticle(articleHtml);
  if (!body.length) throw new Error("empty article body");

  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const title = h1Match ? inlineText(h1Match[1]) : slug;
  const titleTag = inlineText((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "");
  const seoTitle = titleTag.replace(/\s*\|\s*Your Health Now\s*$/i, "").trim();
  const published = html.match(/"datePublished"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
  const monthNames = MONTHS.split("|");
  const dateFromPublished = published
    ? `${monthNames[Number(published[1].slice(5, 7)) - 1]} ${Number(published[1].slice(8, 10))}, ${published[1].slice(0, 4)}`
    : "";
  const hero = html.slice(0, Math.max(html.indexOf('<article class="lg:col-span-8"'), 0));
  const dateMatch = hero.match(new RegExp(`((?:${MONTHS})\\s+\\d{1,2},\\s+\\d{4})`, "i"));
  const readMatch = html.match(/<\/svg>(\d+)<!-- --> min read/);
  const categoryMatch = html.match(/<\/svg>([^<]+)<\/span>\s*<h1\b/i);
  const categoryText = categoryMatch ? decode(categoryMatch[1]).trim() : "";
  const category = CATEGORIES.includes(categoryText) ? categoryText : "Health & Wellness";
  const authorMatch = html.match(/medically reviewed by <!-- -->([^<]+)</i);
  const author = authorMatch ? decode(authorMatch[1]).trim() : "";
  const imageAltMatch = html.match(/<img\b[^>]*alt="([^"]*)"[^>]*data-nimg="fill"/i);
  const words = body
    .flatMap((block) => (block.type === "list" ? block.items : [block.text || ""]))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    slug,
    title,
    seoTitle: seoTitle && seoTitle !== title ? seoTitle : undefined,
    excerpt: metaContent(html, "description"),
    category,
    date: dateFromPublished || (dateMatch ? dateMatch[1] : ""),
    readTime: readMatch ? Number(readMatch[1]) : Math.max(1, Math.round(words / 220)),
    image: "",
    imageAlt: imageAltMatch ? decode(imageAltMatch[1]) : title,
    author: author || undefined,
    documentTitle: titleTag || undefined,
    related: [],
    body,
    remoteImage: metaContent(html, "og:image"),
  };
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "YHN local article sync" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function handwrittenSlugs(source) {
  return new Set([...source.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]));
}

function extensionFrom(url) {
  try {
    const ext = path.extname(new URL(url).pathname).toLowerCase();
    if ([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"].includes(ext)) return ext;
  } catch {
    /* fall through */
  }
  return ".jpg";
}

async function saveImage(slug, remoteUrl) {
  if (!remoteUrl) return "/images/yhn-clone/your-health-now.jpg";
  const ext = extensionFrom(remoteUrl);
  const filename = `${slug}${ext}`;
  const dest = path.join(IMAGE_DIR, filename);
  try {
    await readFile(dest);
  } catch {
    const response = await fetch(remoteUrl, {
      headers: { "user-agent": "YHN local article sync" },
    });
    if (!response.ok) throw new Error(`${response.status} ${remoteUrl}`);
    await mkdir(IMAGE_DIR, { recursive: true });
    await writeFile(dest, Buffer.from(await response.arrayBuffer()));
  }
  return `/images/articles/${filename}`;
}

function emit(articles) {
  const rows = articles.map((article) => {
    const { remoteImage: _remote, ...rest } = article;
    const fields = Object.entries(rest).filter(([, value]) => value !== undefined && value !== "");
    const body = fields
      .map(([key, value]) => `    ${key}: ${JSON.stringify(value, null, 2).replace(/\n/g, "\n    ")},`)
      .join("\n");
    return `  {\n${body}\n  }`;
  });
  return `/** Published articles on ${ORIGIN} that are not in articlesData.ts. Regenerated by scripts/sync-live-articles.mjs. */
export const LIVE_ARTICLES = [
${rows.join(",\n")}
] satisfies import("./articlesData").Article[];
`;
}

/** Card copy on the live /articles page, including CMS excerpts that differ from the meta description. */
async function liveCardFields() {
  const html = await fetchText(`${ORIGIN}/articles`);
  const marker = '{\\"articles\\":';
  const start = html.indexOf(marker);
  if (start === -1) return new Map();
  let depth = 0;
  let end = start;
  for (let i = start; i < html.length; i++) {
    if (html[i] === "\\") {
      i += 1;
      continue;
    }
    if (html[i] === "{") depth += 1;
    else if (html[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  const json = html
    .slice(start, end)
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
  const articles = JSON.parse(json).articles;
  return new Map(
    articles.map((article) => [
      article.slug,
      { excerpt: String(article.excerpt || "").trim(), category: String(article.category || "").trim() },
    ]),
  );
}

function liveArticleEntries(xml) {
  const entries = [];
  const pattern =
    /<loc>https:\/\/yhnhealth\.com\/articles\/([^<]+)<\/loc>\s*(?:<lastmod>([^<]*)<\/lastmod>)?/g;
  for (const match of xml.matchAll(pattern)) {
    const slug = decodeURIComponent(match[1].replace(/\/$/, ""));
    if (slug) entries.push({ slug, lastmod: match[2] || "" });
  }
  return entries;
}

async function readStamp() {
  try {
    return JSON.parse(await readFile(STAMP_FILE, "utf8"));
  } catch {
    return {};
  }
}

async function main() {
  let sitemap;
  try {
    sitemap = await fetchText(`${ORIGIN}/sitemap.xml`);
  } catch (error) {
    console.warn(`[sync-articles] skipped, live site unreachable: ${error.message}`);
    return;
  }

  const localSource = await readFile(ARTICLES_FILE, "utf8");
  const local = handwrittenSlugs(localSource);
  const wanted = liveArticleEntries(sitemap).filter((entry) => !local.has(entry.slug));
  const stamp = await readStamp();
  const current = Object.fromEntries(wanted.map((entry) => [entry.slug, entry.lastmod]));
  const unchanged =
    wanted.length === Object.keys(stamp).length &&
    wanted.every((entry) => stamp[entry.slug] === entry.lastmod);
  if (unchanged) {
    console.log("[sync-articles] local articles already match the live site");
    return;
  }

  if (!wanted.length) {
    await writeFile(OUT_FILE, emit([]));
    await writeFile(STAMP_FILE, "{}\n");
    console.log("[sync-articles] live articles are already in the local article list");
    return;
  }

  console.log(`[sync-articles] pulling ${wanted.length} article${wanted.length === 1 ? "" : "s"}`);
  const cards = await liveCardFields().catch(() => new Map());
  const articles = [];
  const failures = [];
  for (const entry of wanted) {
    try {
      const html = await fetchText(`${ORIGIN}/articles/${entry.slug}`);
      const article = articleFromHtml(entry.slug, html);
      const card = cards.get(entry.slug);
      const metaDescription = article.excerpt;
      if (card?.excerpt) article.excerpt = card.excerpt;
      if (metaDescription && metaDescription !== article.excerpt) article.seoDescription = metaDescription;
      if (card?.category && CATEGORIES.includes(card.category)) article.category = card.category;
      article.image = await saveImage(entry.slug, article.remoteImage);
      delete article.remoteImage;
      articles.push(article);
      console.log(`  ${entry.slug} (${article.body.length} blocks)`);
    } catch (error) {
      failures.push(`${entry.slug}: ${error.message}`);
      console.warn(`  failed ${entry.slug}: ${error.message}`);
    }
  }
  if (!articles.length) {
    console.warn(`[sync-articles] nothing imported (${failures.join("; ")})`);
    return;
  }

  articles.sort((a, b) => a.slug.localeCompare(b.slug));
  await writeFile(OUT_FILE, emit(articles));
  if (!failures.length) await writeFile(STAMP_FILE, `${JSON.stringify(current, null, 2)}\n`);
  console.log(`[sync-articles] wrote ${path.relative(ROOT, OUT_FILE)}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.warn(`[sync-articles] skipped: ${error.message}`);
  });
}
