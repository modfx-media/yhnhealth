import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { LivePreviewListener } from "@/components/cms/LivePreviewListener";
import { RenderRoutedContent } from "@/components/cms/RenderRoutedContent";
import { queryDraftRoutedContentByPath } from "@/lib/cms/query";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

function publicPathFrom(segments: string[] | undefined): string {
  const parts = (segments ?? []).filter(Boolean);
  return parts.length ? `/${parts.join("/")}` : "/";
}

function ExitDraftPreview({ href }: { href: string }): never {
  redirect(href);
}

export default async function DraftPreviewPage({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path: segments } = await params;
  const path = publicPathFrom(segments);
  const exitHref = `${path}?cms_draft=off`;

  const draft = await draftMode();
  if (!draft.isEnabled) redirect(exitHref);

  const routed = await queryDraftRoutedContentByPath(path);
  if (!routed) redirect(exitHref);

  return (
    <>
      <LivePreviewListener />
      <RenderRoutedContent routed={routed} fallback={<ExitDraftPreview href={exitHref} />} />
    </>
  );
}
