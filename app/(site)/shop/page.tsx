import type { Metadata } from "next";
import { ShopHub } from "@/components/shop/ShopViews";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/seoData";
import { SHOP_PATH, SHOP_ROBOTS } from "@/lib/shop";

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await cmsMetadata(SHOP_PATH, buildMetadata(SHOP_PATH))), robots: SHOP_ROBOTS };
}

export default function ShopPage() {
  return (
    <CMSRoute path={SHOP_PATH}>
      <ShopHub />
    </CMSRoute>
  );
}
