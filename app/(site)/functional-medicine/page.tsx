import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/schema";
import { FUNCTIONAL_MEDICINE_FAQS } from "@/data/functional-medicine-faqs";
import FunctionalMedicineClient from "./FunctionalMedicineClient";

export const revalidate = 3600;

const PATH = "/functional-medicine";
const TITLE = "Functional Medicine Telehealth in NJ, PA & Online | YHN";
const DESCRIPTION =
  "Doctor-led functional medicine telehealth from Your Health Now, with offices in Merchantville, NJ and Chalfont, PA and virtual care in 9 states. Book a free 30-minute consult.";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await cmsMetadata(PATH, buildMetadata(PATH));
  return {
    ...meta,
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: {
      ...(typeof meta.openGraph === "object" ? meta.openGraph : {}),
      title: TITLE,
      description: DESCRIPTION,
    },
    twitter: {
      ...(typeof meta.twitter === "object" ? meta.twitter : {}),
      title: TITLE,
      description: DESCRIPTION,
    },
  };
}

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(FUNCTIONAL_MEDICINE_FAQS)} />
      <CMSRoute path={PATH}>
        <FunctionalMedicineClient />
      </CMSRoute>
    </>
  );
}
