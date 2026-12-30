import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seoData";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import MeetTheDoctorClient from "./MeetTheDoctorClient";

export const revalidate = 3600;

const PATH = "/meet-the-doctor";

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, buildMetadata(PATH));
}

export default function Page() {
  return (
    <CMSRoute path={PATH}>
      <MeetTheDoctorClient />
    </CMSRoute>
  );
}
