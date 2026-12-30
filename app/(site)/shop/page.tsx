import type { Metadata } from "next";
import { ShopHub } from "@/components/shop/ShopViews";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/seoData";
import { SHOP_PATH } from "@/lib/shop";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata(SHOP_PATH, buildMetadata(SHOP_PATH));
}

export default function ShopPage() {
  return (
    <CMSRoute path={SHOP_PATH}>
      <ShopHub />
    </CMSRoute>
  );
}
