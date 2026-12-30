import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import ModulePageBySlug from "@/components/page/ModulePageBySlug";

export const revalidate = 3600;

const PATH = "/module-6";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, buildMetadata(PATH));
}

export default function Page() {
  return (
    <CMSRoute path={PATH}>
      <ModulePageBySlug slug="module-6" />
    </CMSRoute>
  );
}
