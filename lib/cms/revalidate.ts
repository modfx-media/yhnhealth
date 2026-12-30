import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import { revalidatePath, revalidateTag } from "next/cache";
import { CMS_CACHE_TAG } from "./cache";

type PathSource = { path?: string | null; slug?: string | null } | null | undefined;

function attempt(label: string, fn: () => void) {
  try {
    fn();
  } catch (error) {
    console.error(`[cms] revalidation failed (${label})`, error);
  }
}

function revalidateCollection(collection: string, paths: Array<string | null | undefined>) {
  attempt(`tags:${collection}`, () => {
    revalidateTag(CMS_CACHE_TAG, "max");
    revalidateTag(`cms:${collection}`, "max");
  });
  for (const path of new Set(paths)) {
    if (!path || !path.startsWith("/")) continue;
    attempt(`path:${path}`, () => revalidatePath(path));
  }
}

export function cmsCollectionHooks(
  collection: string,
  publicPathOf: (doc: PathSource) => string | null | undefined,
): { afterChange: CollectionAfterChangeHook[]; afterDelete: CollectionAfterDeleteHook[] } {
  return {
    afterChange: [
      ({ doc, previousDoc, context }) => {
        if (!context?.disableRevalidate) {
          revalidateCollection(collection, [publicPathOf(doc), publicPathOf(previousDoc)]);
        }
        return doc;
      },
    ],
    afterDelete: [
      ({ doc, context }) => {
        if (!context?.disableRevalidate) {
          revalidateCollection(collection, [publicPathOf(doc)]);
        }
      },
    ],
  };
}

export function cmsGlobalHooks(): { afterChange: GlobalAfterChangeHook[] } {
  return {
    afterChange: [
      ({ doc, context }) => {
        if (!context?.disableRevalidate) {
          attempt("tags:globals", () => {
            revalidateTag(CMS_CACHE_TAG, "max");
          });
          attempt("layout:/", () => revalidatePath("/", "layout"));
        }
        return doc;
      },
    ],
  };
}
