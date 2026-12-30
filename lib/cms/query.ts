import { unstable_cache } from "next/cache";
import type { Where } from "payload";
import type { Page, Post } from "@/payload-types";
import { isPublishDateLive } from "@/lib/ranked/dates";
import { cmsCacheOptions } from "./cache";
import { slugFromArticlePath } from "./paths";
import { getCMS } from "./payload";
import { withCMS } from "./safe";

export type RoutedContent =
  | { collection: "pages"; doc: Page }
  | { collection: "posts"; doc: Post };

export type PublishedGlobalSlug = "header" | "footer" | "site-settings";

async function findRoutedContent(path: string, draft: boolean): Promise<RoutedContent | null> {
  const payload = await getCMS();
  const readOptions = draft ? { draft: true, overrideAccess: true } : { draft: false, overrideAccess: false };
  const publishedOnly: Where[] = draft ? [] : [{ _status: { equals: "published" } }];

  const pages = await payload.find({
    collection: "pages",
    where: { and: [{ path: { equals: path } }, ...publishedOnly] },
    limit: 1,
    depth: 1,
    ...readOptions,
  });

  const page = pages.docs[0];
  if (page && (draft || page._status === "published")) {
    return { collection: "pages", doc: page as Page };
  }

  const articleSlug = slugFromArticlePath(path);
  const pathMatch: Where = articleSlug
    ? {
        or: [
          { path: { equals: `/articles/${articleSlug}` } },
          { path: { equals: `/blog/${articleSlug}` } },
          { slug: { equals: articleSlug } },
        ],
      }
    : { path: { equals: path } };
  const posts = await payload.find({
    collection: "posts",
    where: { and: [pathMatch, ...publishedOnly] },
    sort: "-publishDate",
    limit: articleSlug ? 5 : 1,
    depth: 2,
    ...readOptions,
  });

  const post = articleSlug
    ? posts.docs.find((doc) => doc.path === `/articles/${articleSlug}`) ||
      posts.docs.find((doc) => doc.slug === articleSlug) ||
      posts.docs.find((doc) => doc.path === `/blog/${articleSlug}`)
    : posts.docs[0];
  if (post && (draft || post._status === "published")) {
    if (!draft && !isPublishDateLive(post.publishDate)) return null;
    return { collection: "posts", doc: post as Post };
  }

  return null;
}

const getCachedRoutedContent = unstable_cache(
  (path: string) => findRoutedContent(path, false),
  ["cms-routed-content"],
  cmsCacheOptions("cms:pages", "cms:posts"),
);

/** Throws on a database error. A successful lookup with no document returns null. */
export function queryRoutedContentByPath(path: string): Promise<RoutedContent | null> {
  return getCachedRoutedContent(path);
}

/** Uncached draft read for the dynamic draft preview route only. Never call from public render paths. */
export function queryDraftRoutedContentByPath(path: string): Promise<RoutedContent | null> {
  return findRoutedContent(path, true);
}

const getCachedPublishedPagesForSitemap = unstable_cache(
  async (): Promise<Page[]> => {
    const payload = await getCMS();
    const result = await payload.find({
      collection: "pages",
      where: { _status: { equals: "published" } },
      limit: 5000,
      depth: 0,
      draft: false,
      overrideAccess: false,
      pagination: false,
    });
    return result.docs as Page[];
  },
  ["cms-sitemap-pages"],
  cmsCacheOptions("cms:pages"),
);

/** Throws on a database error so a failed sitemap regeneration keeps the previous sitemap. */
export function queryPublishedPagesForSitemap(): Promise<Page[]> {
  return getCachedPublishedPagesForSitemap();
}

const getCachedPublishedPostsForSitemap = unstable_cache(
  async (): Promise<Post[]> => {
    const payload = await getCMS();
    const result = await payload.find({
      collection: "posts",
      where: { _status: { equals: "published" } },
      limit: 2000,
      depth: 0,
      draft: false,
      overrideAccess: false,
      pagination: false,
    });
    return result.docs as Post[];
  },
  ["cms-sitemap-posts"],
  cmsCacheOptions("cms:posts"),
);

/** Throws on a database error so a failed sitemap regeneration keeps the previous sitemap. */
export function queryPublishedPostsForSitemap(): Promise<Post[]> {
  return getCachedPublishedPostsForSitemap();
}

const getCachedPublishedGlobal = unstable_cache(
  async (slug: PublishedGlobalSlug): Promise<unknown> => {
    const payload = await getCMS();
    const doc = await payload.findGlobal({
      slug,
      draft: false,
      overrideAccess: false,
      depth: 1,
    });
    if (doc && "_status" in doc && doc._status !== "published") return null;
    return doc ?? null;
  },
  ["cms-global"],
  cmsCacheOptions("cms:globals"),
);

export function getPublishedGlobal<T>(slug: PublishedGlobalSlug): Promise<T | null> {
  return withCMS(async () => (await getCachedPublishedGlobal(slug)) as T | null, null);
}
