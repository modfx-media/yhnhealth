import type { Metadata } from "next";
import HomePageView from "@/components/home/HomePageView";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import { SITE_URL } from "@/lib/siteUrl";

export const revalidate = 3600;

const PATH = "/";

const HOME_TITLE = "Chiropractor in Chalfont, PA & Merchantville, NJ | Your Health Now";
const HOME_DESCRIPTION =
  "Your Health Now is a chiropractic and functional medicine clinic in Chalfont, PA and Merchantville, NJ. Get doctor-led care for back pain, sciatica, and more.";

const fallbackMetadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "chiropractor chalfont pa",
    "chiropractor merchantville nj",
    "chiropractor bucks county",
    "functional medicine chalfont",
    "chiropractor near me",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: `${SITE_URL}/`,
    type: "website",
    siteName: "Your Health Now",
    images: [
      {
        url: "/images/yhn-clone/your-health-now.jpg",
        width: 1200,
        height: 630,
        alt: "Your Health Now chiropractic and functional medicine in Chalfont, PA and Merchantville, NJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/images/yhn-clone/your-health-now.jpg"],
  },
  robots: { index: true, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  const meta = await cmsMetadata(PATH, fallbackMetadata);
  return {
    ...meta,
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    openGraph: {
      ...(typeof meta.openGraph === "object" ? meta.openGraph : {}),
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
    },
    twitter: {
      ...(typeof meta.twitter === "object" ? meta.twitter : {}),
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
    },
  };
}

export default function HomePage() {
  return (
    <CMSRoute path={PATH}>
      <HomePageView />
    </CMSRoute>
  );
}
