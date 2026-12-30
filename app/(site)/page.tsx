import type { Metadata } from "next";
import HomePageView from "@/components/home/HomePageView";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import { SITE_URL } from "@/lib/siteUrl";

export const revalidate = 3600;

const PATH = "/";

const fallbackMetadata: Metadata = {
  title: {
    absolute:
      "Your Health Now | Chiropractic Care & Functional Medicine",
  },
  description:
    "Your Health Now is a chiropractic and functional medicine clinic in Chalfont, PA and Merchantville, NJ. Get doctor-led care for back pain, sciatica, and more.",
  keywords: [
    "chiropractor chalfont pa",
    "chiropractor merchantville nj",
    "chiropractor bucks county",
    "functional medicine chalfont",
    "chiropractor near me",
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: "Your Health Now | Chiropractic Care & Functional Medicine",
    description:
      "Your Health Now is a chiropractic and functional medicine clinic in Chalfont, PA and Merchantville, NJ. Get doctor-led care for back pain, sciatica, and more.",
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
    title: "Your Health Now | Chiropractic Care & Functional Medicine",
    description:
      "Your Health Now is a chiropractic and functional medicine clinic in Chalfont, PA and Merchantville, NJ. Get doctor-led care for back pain, sciatica, and more.",
    images: ["/images/yhn-clone/your-health-now.jpg"],
  },
  robots: { index: true, follow: true },
};

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(PATH, fallbackMetadata);
}

export default function HomePage() {
  return (
    <CMSRoute path={PATH}>
      <HomePageView />
    </CMSRoute>
  );
}
