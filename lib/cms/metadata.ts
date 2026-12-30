import type { Metadata } from "next";
import { queryRoutedContentByPath } from "./query";
import { resolveCmsMetadata } from "./resolveMetadata";
import { withCMS } from "./safe";

export async function cmsMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  const routed = await withCMS(() => queryRoutedContentByPath(path), null);
  if (!routed) return fallback;
  return resolveCmsMetadata(routed.doc, fallback, path);
}
