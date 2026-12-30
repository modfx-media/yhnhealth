import { queryRoutedContentByPath } from "@/lib/cms/query";
import { withCMS } from "@/lib/cms/safe";
import { RenderRoutedContent } from "./RenderRoutedContent";

export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  const routed = await withCMS(() => queryRoutedContentByPath(path), null);
  if (!routed) return children;
  return <RenderRoutedContent routed={routed} fallback={children} />;
}
