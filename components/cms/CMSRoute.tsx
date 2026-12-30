import { queryRoutedContentByPath } from "@/lib/cms/query";
import { RenderRoutedContent } from "./RenderRoutedContent";

export async function CMSRoute({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  const routed = await queryRoutedContentByPath(path);
  if (!routed) return children;
  return <RenderRoutedContent routed={routed} fallback={children} />;
}
