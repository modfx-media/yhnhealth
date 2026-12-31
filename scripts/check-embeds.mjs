#!/usr/bin/env node
// Fails the build when an embedded page (iframe src) points at a file that is
// not shipped in public/, or when a self-hosted embed bundle references a
// missing asset. The 3D Spine Simulator once broke silently this way after the
// site migration dropped the files it was framing.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, normalize, relative } from "node:path";

const ROOT = process.cwd();
const PUBLIC = join(ROOT, "public");
const SOURCE_DIRS = ["app", "components", "lib"];
const SITE_ORIGIN = /^https?:\/\/(www\.)?yhnhealth\.com/i;
const BUNDLES = [
  {
    entry: "content/chiromatrix/3d_spine/nerve_chart/index.htm",
    vertebrae: [
      ...Array.from({ length: 7 }, (_, i) => `C${i + 1}`),
      ...Array.from({ length: 12 }, (_, i) => `T${i + 1}`),
      ...Array.from({ length: 5 }, (_, i) => `L${i + 1}`),
      "SACR",
    ],
  },
];

const errors = [];

function walk(dir, exts, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.some((ext) => name.endsWith(ext))) out.push(full);
  }
  return out;
}

const stripQuery = (ref) => ref.split(/[?#]/)[0];

// 1. Every iframe in the app that embeds a same-site page must have its file in public/.
const constants = new Map();
for (const file of SOURCE_DIRS.flatMap((dir) => walk(join(ROOT, dir), [".tsx", ".ts"]))) {
  const text = readFileSync(file, "utf8");
  for (const [, name, value] of text.matchAll(/const\s+([A-Z_][A-Z0-9_]*)\s*=\s*["'`]([^"'`]+)["'`]/g)) {
    constants.set(name, value);
  }
  for (const [, tag] of text.matchAll(/<iframe\b([\s\S]*?)\/?>/g)) {
    const attr = tag.match(/\bsrc=(?:\{\s*)?["'`]?([^"'`}\s]+)/);
    if (!attr) continue;
    let src = attr[1];
    if (/^[A-Z_][A-Z0-9_]*$/.test(src)) src = constants.get(src) ?? text.match(new RegExp(`${src}\\s*=\\s*["'\`]([^"'\`]+)`))?.[1];
    if (!src) continue;
    if (SITE_ORIGIN.test(src)) {
      errors.push(`${relative(ROOT, file)}: iframe uses an absolute yhnhealth.com URL (${src}); use a relative path so previews and local builds load it too.`);
      src = src.replace(SITE_ORIGIN, "");
    }
    if (!src.startsWith("/") || src.startsWith("//")) continue;
    const path = stripQuery(src);
    if (!/\.[a-z0-9]+$/i.test(path)) continue;
    if (!existsSync(join(PUBLIC, path))) {
      errors.push(`${relative(ROOT, file)}: iframe src ${src} has no file at public${path}.`);
    }
  }
}

// 2. Every asset referenced inside a self-hosted embed bundle must exist.
const REF = /(?:src|href)\s*=\s*["']([^"'#]+)["']|url\(\s*["']?([^"')]+)["']?\s*\)|src:\s*"([^"]+)"/gi;
for (const bundle of BUNDLES) {
  const entry = join(PUBLIC, bundle.entry);
  if (!existsSync(entry)) {
    errors.push(`Missing embed bundle entry public/${bundle.entry}.`);
    continue;
  }
  const bundleDir = dirname(entry);
  const pages = walk(bundleDir, [".htm", ".html", ".css", ".js"]).filter((file) => !file.endsWith(".min.js"));
  for (const file of pages) {
    const text = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
    for (const match of text.matchAll(REF)) {
      const ref = stripQuery((match[1] ?? match[2] ?? match[3]).trim());
      if (!ref || /^(https?:|\/\/|data:|mailto:|tel:|javascript:|about:)/i.test(ref) || ref.includes("+")) continue;
      // Script paths resolve against the page that loads them, which may sit one level up.
      const bases = file.endsWith(".js") ? [dirname(file), dirname(dirname(file))] : [dirname(file)];
      const targets = ref.startsWith("/") ? [join(PUBLIC, ref)] : bases.map((base) => normalize(join(base, ref)));
      if (!targets.some(existsSync)) errors.push(`${relative(ROOT, file)} references missing ${ref}.`);
    }
  }
  for (const v of bundle.vertebrae) {
    const frames = Array.from({ length: 6 }, (_, i) => `${v}/${i + 1}.png`);
    for (const img of [...frames, `${v}.png`, `${v}-nerves.gif`, `${v}-spine.png`]) {
      if (!existsSync(join(bundleDir, "images", img))) errors.push(`Spine simulator image missing: images/${img}.`);
    }
  }
}

if (errors.length) {
  console.error(`check-embeds: ${errors.length} problem(s) found\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}
console.log("check-embeds: embedded pages and their assets are present.");
