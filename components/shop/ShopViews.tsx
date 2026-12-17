import Link from "next/link";
import Image from "next/image";
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgePercent,
  BedDouble,
  Check,
  Droplets,
  Dumbbell,
  Flame,
  Footprints,
  Hand,
  Heart,
  Hourglass,
  Leaf,
  MapPin,
  Moon,
  Package,
  Pill,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Stethoscope,
  Sun,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/page/Primitives";
import {
  CASTING_LINKS,
  SHOP_COLLECTIONS,
  SHOP_INTRO,
  SHOP_PATH,
  type ShopButton,
  type ShopCollection,
  type ShopGroup,
  type ShopProduct,
} from "@/lib/shop";

const CLINICS = [
  { city: "Merchantville, NJ", address: "5 W Chestnut Ave, Merchantville, NJ 08109" },
  { city: "Chalfont, PA", address: "350 N Main St #201, Chalfont, PA 18914" },
];

const TILE_TONES = ["bg-mist", "bg-cream", "bg-steel-soft/60", "bg-[#F1EBDF]"];

const ICON_RULES: [RegExp, LucideIcon][] = [
  [/mattress/i, BedDouble],
  [/sleep|calm|pillow|tempur/i, Moon],
  [/heart/i, Heart],
  [/immune/i, ShieldCheck],
  [/energy/i, Zap],
  [/gut|digest/i, Leaf],
  [/hair|shampoo|scalp/i, Droplets],
  [/skin|beauty|glow|serum|lotion|oil|moisturi|mascara|blush|lip|brow|liner|gloss/i, Sparkles],
  [/aging|longevity|midlife|perimenopause/i, Hourglass],
  [/strength|band|mat\b|pilates|ring|resistance|sculpt|cor(fit|pak)?\b.*back|exercise/i, Dumbbell],
  [/biofreeze|cold/i, Snowflake],
  [/red light|infrared|mitopro/i, Sun],
  [/heat/i, Flame],
  [/theracane|massage/i, Hand],
  [/cushion|lumbar|seat|coccyx|cervical orthotic|sacroiliac|back support/i, Armchair],
  [/orthotic|foot/i, Footprints],
  [/cleaner|laundry|dishwasher|home/i, Leaf],
  [/cycle|pms|hormone|female/i, Heart],
  [/foundation|daily/i, Sun],
];

function productIcon(product: ShopProduct, collection: ShopCollection): LucideIcon {
  const text = `${product.name} ${product.summary ?? ""}`;
  for (const [pattern, Icon] of ICON_RULES) if (pattern.test(text)) return Icon;
  return collection.slug === "physician-grade-supplements" ? Pill : Package;
}

function productCount(collection: ShopCollection): number {
  return collection.groups.reduce((total, group) => total + group.products.length, 0);
}

function countLabel(collection: ShopCollection): string {
  const count = productCount(collection);
  const noun = collection.slug === "physician-grade-supplements" ? "pack" : "product";
  return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

function sourceLabel(href: string): string {
  if (href.includes("fullscript.com")) return "Ships via Fullscript";
  if (href.includes("myshopify.com")) return "Ships via YHN Shop";
  if (href.includes("janeapp.com")) return "Book at a YHN clinic";
  return "Partner discount";
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function OutboundButton({
  link,
  variant = "solid",
  full = false,
}: {
  link: ShopButton;
  variant?: "solid" | "outline" | "light";
  full?: boolean;
}) {
  const styles = {
    solid: "bg-brand text-white hover:bg-brand-dark",
    outline: "border border-brand/25 bg-white text-brand hover:border-brand hover:bg-brand hover:text-white",
    light: "bg-white text-brand hover:bg-cream",
  }[variant];
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles} ${full ? "w-full" : ""}`}
    >
      {link.label}
      <ArrowUpRight size={16} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function OfferPill({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
        tone === "light" ? "border border-accent/40 bg-white/90 text-brand backdrop-blur" : "bg-accent text-brand-dark"
      }`}
    >
      <BadgePercent size={16} aria-hidden className={tone === "light" ? "text-accent-dark" : ""} />
      {SHOP_INTRO.offer}
    </p>
  );
}

/** Full-bleed banner: the PDF artwork keeps its subject on the right, so copy sits on the left. */
function ShopHero({
  image,
  imageAlt,
  trail,
  eyebrow,
  title,
  children,
}: {
  image: string;
  imageAlt: string;
  trail: { label: string; href?: string }[];
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream-light">
      <div className="relative aspect-[16/9] w-full md:absolute md:inset-0 md:aspect-auto">
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover object-right" />
        <div
          aria-hidden
          className="absolute inset-0 hidden bg-gradient-to-r from-cream-light via-cream-light/90 to-cream-light/0 md:block md:via-35% md:to-65%"
        />
      </div>
      <div className="container relative py-10 md:py-24 lg:py-28">
        <div className="max-w-xl">
          <Breadcrumbs trail={trail} />
          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.32em] text-accent-dark">{eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] text-brand-dark md:text-6xl">{title}</h1>
          {children}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  group,
  collection,
  index,
  wide = false,
}: {
  product: ShopProduct;
  group: ShopGroup;
  collection: ShopCollection;
  index: number;
  wide?: boolean;
}) {
  const Icon = productIcon(product, collection);
  const isPack = Boolean(product.includes?.length);
  const summaryIsLabel = isPack && (product.summary?.length ?? 0) < 40;
  const link: ShopButton | undefined =
    product.button ?? (group.button ? { label: "Shop now", href: group.button.href } : undefined);
  const discount = product.button?.label.match(/save\s+\d+%/i)?.[0];
  const badge = discount ? discount.replace(/^save/i, "Save") : isPack ? "YHN Pack" : "Physician pick";
  const images = product.images ?? [];

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-brand/10 bg-white shadow-[0_1px_2px_rgba(20,35,72,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-card ${
        wide ? "md:flex-row" : ""
      }`}
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden border-b border-brand/5 ${images.length ? "bg-white" : TILE_TONES[index % TILE_TONES.length]} ${
          wide ? "md:aspect-auto md:min-h-[300px] md:w-2/5 md:shrink-0" : ""
        }`}
      >
        {images.length > 1 ? (
          <div
            role="img"
            aria-label={product.includes?.join(", ") ?? product.name}
            className="absolute inset-0 flex items-center justify-center px-8 pb-6 pt-12"
          >
            {images.map((src, i) => (
              <div
                key={src}
                className={`relative h-full flex-1 transition-transform duration-500 group-hover:-translate-y-1 ${i > 0 ? "-ml-5" : ""}`}
                style={{ zIndex: images.length - i }}
              >
                <Image src={src} alt="" fill sizes="200px" className="object-contain drop-shadow-[0_8px_12px_rgba(20,35,72,0.12)]" />
              </div>
            ))}
          </div>
        ) : images.length === 1 ? (
          <Image
            src={images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            className={`transition-transform duration-500 group-hover:scale-105 ${
              images[0].startsWith("/images/shop/products/") ? "object-contain p-6 pt-12" : "object-cover"
            }`}
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.08]"
              style={{ backgroundImage: "radial-gradient(#1F3563 1px, transparent 1px)", backgroundSize: "18px 18px" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-card ring-8 ring-white/50 transition-transform duration-500 group-hover:scale-110">
                <Icon size={38} strokeWidth={1.4} className="text-brand" aria-hidden />
              </span>
            </div>
          </>
        )}
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
            discount ? "bg-accent text-brand-dark" : "bg-white/90 text-brand ring-1 ring-brand/10"
          }`}
        >
          {badge}
        </span>
        {isPack ? (
          <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
            {product.includes!.length} items
          </span>
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col p-6 ${wide ? "md:justify-center md:p-10" : ""}`}>
        {summaryIsLabel ? (
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-dark">{product.summary}</p>
        ) : null}
        <h3 className={`font-display text-xl leading-snug text-brand-dark md:text-2xl ${summaryIsLabel ? "mt-2" : ""}`}>
          {product.name}
        </h3>
        {product.summary && !summaryIsLabel ? (
          <p className="mt-3 text-sm leading-relaxed text-stone">{product.summary}</p>
        ) : null}
        {isPack ? (
          <ul className="mt-4 space-y-2 rounded-2xl bg-cream-light p-4">
            {product.includes!.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-ink">
                <Check size={16} className="mt-0.5 shrink-0 text-accent-dark" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className={wide ? "pt-8 md:max-w-xs" : "mt-auto pt-6"}>
          {link ? (
            <>
              <OutboundButton link={link} variant={product.button ? "solid" : "outline"} full />
              <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-stone-light">
                {sourceLabel(link.href)}
              </p>
            </>
          ) : collection.slug === "custom-solutions" ? (
            <a
              href="#casting"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Schedule a casting
              <ArrowRight size={16} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function CollectionCard({ collection, featured = false }: { collection: ShopCollection; featured?: boolean }) {
  return (
    <Link
      href={`${SHOP_PATH}/${collection.slug}`}
      className={`group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-dark ${
        featured ? "md:min-h-[420px]" : ""
      }`}
    >
      <Image
        src={collection.image}
        alt={collection.imageAlt}
        fill
        sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
        style={{ objectPosition: collection.imageFocus }}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/35 to-transparent" />
      <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand backdrop-blur">
        {countLabel(collection)}
      </span>
      <div className="relative p-6 md:p-8">
        <h3 className={`font-display text-white ${featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"}`}>
          {collection.title}
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">{collection.card}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
          Shop collection
          <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function CollectionTabs({ active }: { active?: string }) {
  return (
    <nav aria-label="Shop collections" className="border-b border-brand/10 bg-white">
      <div className="container">
        <ul className="-mx-1 flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible">
          <li className="shrink-0 px-1">
            <Link
              href={SHOP_PATH}
              className="inline-flex rounded-full border border-brand/15 px-4 py-2 text-sm font-medium text-stone transition hover:border-brand hover:text-brand"
            >
              All
            </Link>
          </li>
          {SHOP_COLLECTIONS.map((collection) => {
            const current = collection.slug === active;
            return (
              <li key={collection.slug} className="shrink-0 px-1">
                <Link
                  href={`${SHOP_PATH}/${collection.slug}`}
                  aria-current={current ? "page" : undefined}
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-medium transition ${
                    current
                      ? "bg-brand text-white"
                      : "border border-brand/15 text-stone hover:border-brand hover:text-brand"
                  }`}
                >
                  {collection.navLabel}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

function OfferBand({ background = "bg-white" }: { background?: string }) {
  return (
    <section className={`${background} pb-20`}>
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-dark px-8 py-12 text-white md:px-14 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "26px 26px" }}
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-script text-4xl leading-[1.3] text-accent md:text-5xl">{SHOP_INTRO.tagline}</p>
              <p className="mt-3 font-display text-2xl md:text-3xl">{SHOP_INTRO.offer}</p>
            </div>
            <Link
              href={SHOP_PATH}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-brand-dark transition hover:bg-white md:self-auto"
            >
              Browse all collections
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const PERKS: { icon: LucideIcon; title: string; copy: string }[] = [
  { icon: Stethoscope, title: "Physician-curated", copy: "Selected by the doctors at Your Health Now." },
  { icon: Award, title: "Professional-grade", copy: "Chosen for quality, usefulness, and value." },
  { icon: BadgePercent, title: "10% off", copy: "On all purchases through the YHN Shop." },
  { icon: ShieldCheck, title: "Shop with confidence", copy: "Ships through Fullscript and the YHN Shop." },
];

function HeroTitle({ title }: { title: string }) {
  const [first, ...rest] = title.split(". ");
  if (!rest.length) return <>{title}</>;
  return (
    <>
      {first}.{" "}
      <em className="font-display italic text-accent-dark">{rest.join(". ")}</em>
    </>
  );
}

export function ShopHub() {
  const supplements = SHOP_COLLECTIONS[0];
  const packGroup = supplements.groups[0];
  const lillee = SHOP_COLLECTIONS.find((c) => c.slug === "lifestyle-by-lillee")!;
  const partners = SHOP_COLLECTIONS.find((c) => c.slug === "partner-recommendations")!;
  const lilleeCategories = lillee.groups.filter((g) => g.title && g.products.length);
  const totalProducts = SHOP_COLLECTIONS.reduce((sum, c) => sum + productCount(c), 0);
  const marquee = SHOP_COLLECTIONS.map((c) => c.title);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-light">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-steel-soft/50 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 left-1/3 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="container relative grid items-center gap-14 py-12 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-brand backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              The YHN Shop
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-brand-dark md:text-7xl">
              <HeroTitle title={SHOP_INTRO.title} />
            </h1>
            <p className="mt-5 block py-1 font-script text-4xl leading-[1.3] text-accent-dark md:text-5xl">
              {SHOP_INTRO.tagline}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone md:text-lg">{SHOP_INTRO.paragraphs[0]}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#collections"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Shop collections
                <ArrowRight size={16} aria-hidden />
              </a>
              <a
                href="#packs"
                className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-7 py-3.5 text-sm font-semibold text-brand transition hover:border-brand"
              >
                Supplement packs
              </a>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 divide-x divide-brand/10 border-t border-brand/10 pt-6">
              {[
                { value: String(SHOP_COLLECTIONS.length), label: "Collections" },
                { value: `${totalProducts}+`, label: "Curated picks" },
                { value: "10%", label: "Off every order" },
              ].map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl text-brand-dark md:text-4xl">{stat.value}</dd>
                  <dd className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-card-hover">
              <Image
                src={SHOP_INTRO.image}
                alt={SHOP_INTRO.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[86%_center]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-3 bottom-8 flex items-center gap-3 rounded-2xl bg-white/95 p-4 pr-6 shadow-card-hover backdrop-blur md:-left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent-dark">
                <BadgePercent size={22} strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <p className="font-display text-xl leading-none text-brand-dark">10% off</p>
                <p className="mt-1 text-xs text-stone">All purchases through the YHN Shop</p>
              </div>
            </div>
            <div className="absolute -left-3 top-8 flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2.5 shadow-card backdrop-blur md:-left-6">
              <Stethoscope size={16} className="text-brand" aria-hidden />
              <span className="text-xs font-semibold text-brand">Physician-curated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Collection ticker */}
      <div className="overflow-hidden bg-brand-dark py-5" aria-hidden>
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {[...marquee, ...marquee].map((name, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className="whitespace-nowrap px-8 font-display text-xl italic text-white/85 md:text-2xl">{name}</span>
                  <Sparkles size={14} className="text-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Shop by category */}
      <section id="collections" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className="container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent-dark">Shop by collection</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight text-brand-dark md:text-5xl">
                Find what you <em className="italic text-accent-dark">need</em>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-stone">{SHOP_INTRO.paragraphs[2]}</p>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {SHOP_COLLECTIONS.map((collection) => (
              <li key={collection.slug}>
                <Link
                  href={`${SHOP_PATH}/${collection.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-card-hover"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-square">
                    <Image
                      src={collection.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                      style={{ objectPosition: collection.imageFocus }}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand shadow-sm">
                      {countLabel(collection)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="font-display text-xl leading-snug text-brand-dark md:text-[1.35rem]">{collection.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{collection.card}</p>
                    <div className="mt-auto pt-5">
                      <span className="inline-flex items-center justify-center gap-2 rounded-full border border-brand/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                        Shop now
                        <ArrowRight size={14} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
            <li className="md:col-span-2 lg:col-span-1">
              <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[1.75rem] bg-brand-dark p-7 text-white md:p-8">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.08]"
                  style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
                />
                <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-2xl" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <BadgePercent size={24} strokeWidth={1.6} aria-hidden />
                  </span>
                  <p className="mt-6 font-display text-6xl leading-none tracking-tight">10% off</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">All purchases through the YHN Shop.</p>
                </div>
                <p className="relative mt-8 py-1 font-script text-3xl leading-[1.3] text-accent">{SHOP_INTRO.tagline}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Spotlight */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="container">
          <div className="grid overflow-hidden rounded-[2.5rem] bg-brand-dark text-white lg:grid-cols-2">
            <div className="relative min-h-[340px] lg:min-h-[560px]">
              <Image
                src={lillee.image}
                alt={lillee.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[80%_center]"
              />
            </div>
            <div className="relative flex flex-col justify-center p-8 md:p-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "26px 26px" }}
              />
              <div className="relative">
                <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent">Collection spotlight</p>
                <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">{lillee.title}</h2>
                <p className="mt-3 py-1 font-script text-4xl leading-[1.3] text-accent md:text-5xl">
                  Clean. Strong. Beautiful. Well.
                </p>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">{lillee.description}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {lilleeCategories.map((group) => (
                    <li key={group.title}>
                      <Link
                        href={`${SHOP_PATH}/${lillee.slug}#${slugify(group.title!)}`}
                        className="inline-flex rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition hover:border-accent hover:bg-accent hover:text-brand-dark"
                      >
                        {group.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`${SHOP_PATH}/${lillee.slug}`}
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-brand-dark transition hover:bg-white"
                >
                  Shop Lifestyle by Lillee
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packs carousel */}
      <section id="packs" className="scroll-mt-24 overflow-hidden bg-cream-light py-16 md:py-24">
        <div className="container">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent-dark">YHN-curated packs</p>
              <h2 className="mt-3 font-display text-4xl tracking-tight text-brand-dark md:text-5xl">
                Start with the <em className="italic text-accent-dark">foundations</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone md:text-lg">{SHOP_INTRO.paragraphs[1]}</p>
            </div>
            <Link
              href={`${SHOP_PATH}/${supplements.slug}`}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand/20 bg-white px-5 py-2.5 text-sm font-semibold text-brand transition hover:border-brand md:self-auto"
            >
              See all {countLabel(supplements)}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
        <div className="container mt-12">
          <ul className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 [scrollbar-width:none] md:-mx-8 md:px-8">
            {packGroup.products.map((product, i) => (
              <li key={product.name} className="w-[290px] shrink-0 snap-start md:w-[320px]">
                <ProductCard product={product} group={packGroup} collection={supplements} index={i} />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-stone-light">Scroll to see all packs</p>
        </div>
      </section>

      {/* Why shop YHN */}
      <section className="bg-white py-16 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="flex flex-col">
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent-dark">Why shop YHN</p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-brand-dark md:text-5xl">
              The doctors have done the searching and <em className="italic text-accent-dark">sorting</em> for you.
            </h2>
            <div className="relative mt-8 min-h-[220px] flex-1 overflow-hidden rounded-[2rem]">
              <Image
                src={partners.image}
                alt={partners.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                style={{ objectPosition: partners.imageFocus }}
                className="object-cover"
              />
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-brand/10 bg-brand/10 sm:grid-cols-2">
            {PERKS.map(({ icon: Icon, title, copy }) => (
              <div key={title} className="bg-white p-7 md:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-brand">
                  <Icon size={22} strokeWidth={1.6} aria-hidden />
                </span>
                <p className="mt-5 font-display text-xl text-brand-dark">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfferBand />
    </main>
  );
}

function GroupSection({ group, collection, offset }: { group: ShopGroup; collection: ShopCollection; offset: number }) {
  const id = group.title ? slugify(group.title) : undefined;

  if (!group.products.length) {
    return (
      <div className="grid items-center gap-10 rounded-[2rem] bg-cream-light p-8 md:grid-cols-[1fr_auto] md:p-12">
        <div>
          <p className="font-script text-4xl leading-[1.3] text-accent-dark md:text-5xl">Clean. Strong. Beautiful. Well.</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone md:text-lg">{group.intro}</p>
        </div>
      </div>
    );
  }

  return (
    <section id={id} className="scroll-mt-24">
      {group.title || group.button ? (
        <div className="flex flex-col gap-5 border-b border-brand/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {group.title ? (
              <h2 className="font-display text-3xl text-brand-dark md:text-4xl">{group.title}</h2>
            ) : (
              <h2 className="font-display text-3xl text-brand-dark md:text-4xl">Shop the collection</h2>
            )}
            {group.intro && group.title ? (
              <p className="mt-3 text-base leading-relaxed text-stone">{group.intro}</p>
            ) : null}
          </div>
          {group.button ? <OutboundButton link={group.button} variant="outline" /> : null}
        </div>
      ) : null}
      {group.products.length === 1 ? (
        <div className="mt-8">
          <ProductCard product={group.products[0]} group={group} collection={collection} index={offset} wide />
        </div>
      ) : (
        <div className={`mt-8 grid gap-6 sm:grid-cols-2 ${group.products.length === 2 ? "" : "lg:grid-cols-3"}`}>
          {group.products.map((product, i) => (
            <ProductCard key={product.name} product={product} group={group} collection={collection} index={offset + i} />
          ))}
        </div>
      )}
    </section>
  );
}

export function ShopCollectionPage({ collection }: { collection: ShopCollection }) {
  const titledGroups = collection.groups.filter((group) => group.title && group.products.length);
  const leadIntro = collection.groups[0]?.title ? undefined : collection.groups[0]?.intro;
  const index = SHOP_COLLECTIONS.findIndex((c) => c.slug === collection.slug);
  const more = [1, 2, 3].map((step) => SHOP_COLLECTIONS[(index + step) % SHOP_COLLECTIONS.length]);
  const shopAll = collection.groups.find((group) => group.button)?.button;
  const isCustom = collection.slug === "custom-solutions";

  let offset = 0;

  return (
    <main>
      <ShopHero
        image={collection.image}
        imageAlt={collection.imageAlt}
        trail={[
          { label: "Home", href: "/" },
          { label: "Shop", href: SHOP_PATH },
          { label: collection.title },
        ]}
        eyebrow={`YHN Shop · ${countLabel(collection)}`}
        title={collection.title}
      >
        <div className="mt-6 h-[3px] w-20 bg-accent" />
        <p className="mt-6 text-base leading-relaxed text-stone md:text-lg">
          {collection.slug === "lifestyle-by-lillee" ? collection.description : leadIntro ?? collection.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {isCustom ? (
            <a
              href="#casting"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Schedule a casting
              <ArrowRight size={16} aria-hidden />
            </a>
          ) : shopAll && collection.groups.length === 1 ? (
            <OutboundButton link={shopAll} />
          ) : (
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Browse products
              <ArrowRight size={16} aria-hidden />
            </a>
          )}
          <OfferPill />
        </div>
      </ShopHero>

      <CollectionTabs active={collection.slug} />

      <div id="products" className="scroll-mt-24 bg-white py-14 md:py-20">
        <div className="container space-y-16 md:space-y-20">
          {titledGroups.length > 1 ? (
            <nav aria-label="Jump to a category" className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.22em] text-stone">Jump to</span>
              {titledGroups.map((group) => (
                <a
                  key={group.title}
                  href={`#${slugify(group.title!)}`}
                  className="rounded-full bg-mist px-4 py-2 text-sm font-medium text-brand transition hover:bg-brand hover:text-white"
                >
                  {group.title}
                </a>
              ))}
            </nav>
          ) : null}

          {collection.groups.map((group) => {
            const start = offset;
            offset += group.products.length;
            return (
              <GroupSection key={group.title || "intro"} group={group} collection={collection} offset={start} />
            );
          })}

          {isCustom ? (
            <section id="casting" className="scroll-mt-24">
              <div className="border-b border-brand/10 pb-6">
                <h2 className="font-display text-3xl text-brand-dark md:text-4xl">Schedule your casting</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone">
                  Custom orthotics are cast in person. Choose the clinic that is most convenient for you.
                </p>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {CASTING_LINKS.map((link, i) => (
                  <div key={link.href} className="flex flex-col rounded-3xl border border-brand/10 bg-cream-light p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-card">
                      <MapPin size={22} strokeWidth={1.6} aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-2xl text-brand-dark">{CLINICS[i]?.city}</h3>
                    <p className="mt-1 text-sm text-stone">{CLINICS[i]?.address}</p>
                    <div className="mt-6">
                      <OutboundButton link={link} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>

      <section className="bg-cream-light py-16 md:py-20">
        <div className="container">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl text-brand-dark md:text-4xl">Explore more collections</h2>
            <Link
              href={SHOP_PATH}
              className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-brand hover:text-brand-light md:inline-flex"
            >
              View all
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {more.map((c) => (
              <CollectionCard key={c.slug} collection={c} />
            ))}
          </div>
        </div>
      </section>

      <OfferBand background="bg-cream-light" />
    </main>
  );
}
