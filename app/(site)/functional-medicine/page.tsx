import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import FunctionalMedicineClient from "./FunctionalMedicineClient";

export const revalidate = 3600;

const PATH = "/functional-medicine";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, buildMetadata(PATH));
}

export default function Page() {
  return (
    <CMSRoute path={PATH}>
      <FunctionalMedicineClient />
    </CMSRoute>
  );
}
