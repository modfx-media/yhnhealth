import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import JsonLd from "@/components/JsonLd";
import { meetTheDoctorJsonLd } from "@/lib/schema";
import MeetTheDoctorClient from "./MeetTheDoctorClient";

const PATH = "/meet-the-doctor";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, buildMetadata(PATH));
}

export default function Page() {
  return (
    <>
      <JsonLd data={meetTheDoctorJsonLd()} />
      <CMSRoute path={PATH}>
        <MeetTheDoctorClient />
      </CMSRoute>
    </>
  );
}
