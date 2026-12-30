import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import ServicePageBySlug from "@/components/page/ServicePageBySlug";

export const revalidate = 3600;

const PATH = "/lifestyle-and-nutritional-advice";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, buildMetadata(PATH));
}

export default function Page() {
  return (
    <CMSRoute path={PATH}>
      <ServicePageBySlug slug="lifestyle-and-nutritional-advice" />
    </CMSRoute>
  );
}
