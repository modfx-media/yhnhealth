import type { MetadataRoute } from "next";
import { SITE_PATHS } from "@/lib/navigation";
import { TELEHEALTH_STATES } from "@/data/telehealth-states";
import { PUBLISHED_STATE_PAGES } from "@/content/states";
import { HO_CONTENT_UPDATED } from "@/content/states/updated";
import { getPublishedBlogSlugs } from "@/lib/ranked/posts";
import { SITE_URL } from "@/lib/siteUrl";
import { canonicalSlugForCmsPost } from "@/lib/cms/articles";
import { articlePublicPath } from "@/lib/cms/paths";
import { queryPublishedPagesForSitemap, queryPublishedPostsForSitemap } from "@/lib/cms/query";
import { isPublishDateLive } from "@/lib/ranked/dates";
import { isProductionBuild } from "@/lib/cms/safe";
import type { Page, Post } from "@/payload-types";


export const revalidate = 3600;
const BASE = SITE_URL;

function cmsSkip(meta?: { noIndex?: boolean | null; excludeFromSitemap?: boolean | null } | null) {
  return Boolean(meta?.noIndex || meta?.excludeFromSitemap);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date("2026-09-02T12:00:00.000Z");
  let cmsPages: Page[] = [];
  let cmsPosts: Post[] = [];
  let slugs: string[] = [];
  try {
    [cmsPages, cmsPosts, slugs] = await Promise.all([
      queryPublishedPagesForSitemap(),
      queryPublishedPostsForSitemap(),
      getPublishedBlogSlugs(),
    ]);
  } catch (error) {
    // A failed runtime read must throw so Next keeps the previous sitemap.
    // During `next build`, fall back to the static URL list so the build succeeds.
    if (!isProductionBuild()) throw error;
    console.error("[sitemap] CMS or blog read failed during build; using the static URL list", error);
    const { getLocalBlogPosts } = await import("@/lib/ranked/local-posts");
    slugs = getLocalBlogPosts()
      .filter((post) => isPublishDateLive(post.publishDate))
      .map((post) => post.slug);
  }

  const skip = new Set<string>();
  const cmsDates = new Map<string, Date>();
  for (const page of cmsPages) {
    if (!page.path) continue;
    if (cmsSkip(page.meta)) skip.add(page.path);
    const stamp = page.sourceUpdatedAt || page.updatedAt;
    if (stamp) cmsDates.set(page.path, new Date(stamp));
  }
  const cmsArticlePaths = new Set<string>();
  for (const post of cmsPosts) {
    const publicPath = articlePublicPath(post);
    if (!publicPath) continue;
    if (cmsSkip(post.meta)) {
      skip.add(publicPath);
      continue;
    }
    if (!isPublishDateLive(post.publishDate) || canonicalSlugForCmsPost(post)) continue;
    if (post.updatedAt) cmsDates.set(publicPath, new Date(post.updatedAt));
    cmsArticlePaths.add(publicPath);
  }

  const entry = (path: string, extras: Omit<MetadataRoute.Sitemap[number], "url">) => {
    if (skip.has(path)) return null;
    return {
      url: `${BASE}${path === "/" ? "" : path}`,
      lastModified: cmsDates.get(path) || extras.lastModified,
      changeFrequency: extras.changeFrequency,
      priority: extras.priority,
    };
  };

  const core = SITE_PATHS.map((path) =>
    entry(path, {
      lastModified,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1.0 : 0.7,
    }),
  ).filter(Boolean) as MetadataRoute.Sitemap;

  const telehealthStates = TELEHEALTH_STATES.map((s) =>
    entry(`/functional-medicine/${s.slug}`, { lastModified, changeFrequency: "monthly", priority: 0.7 }),
  ).filter(Boolean) as MetadataRoute.Sitemap;

  const stateGuideUpdated = new Date(`${HO_CONTENT_UPDATED}T12:00:00.000Z`);
  const stateGuides = [
    entry("/states", { lastModified: stateGuideUpdated, changeFrequency: "weekly", priority: 0.8 }),
    ...PUBLISHED_STATE_PAGES.map((state) =>
      entry(`/health-optimization-programs/${state.slug}`, {
        lastModified: stateGuideUpdated,
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
  ].filter(Boolean) as MetadataRoute.Sitemap;

  const articlePaths = new Set(slugs.map((slug) => `/articles/${slug}`));
  for (const path of cmsArticlePaths) articlePaths.add(path);
  const articles = [...articlePaths]
    .map((path) => entry(path, { lastModified, changeFrequency: "weekly", priority: 0.6 }))
    .filter(Boolean) as MetadataRoute.Sitemap;

  const landingPages = [
    entry("/functional-medicine-special-offer", {
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  ].filter(Boolean) as MetadataRoute.Sitemap;

  return [...core, ...telehealthStates, ...stateGuides, ...articles, ...landingPages];
}
