import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopCollectionPage } from "@/components/shop/ShopViews";
import { CMSRoute } from "@/components/cms/CMSRoute";
import { cmsMetadata } from "@/lib/cms/metadata";
import { buildMetadata } from "@/lib/seoData";
import { SHOP_COLLECTIONS, SHOP_PATH, SHOP_ROBOTS, shopCollection } from "@/lib/shop";

type Params = { collection: string };

export function generateStaticParams(): Params[] {
  return SHOP_COLLECTIONS.map((collection) => ({ collection: collection.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { collection: slug } = await params;
  const collection = shopCollection(slug);
  if (!collection) return { title: "Shop", robots: SHOP_ROBOTS };
  const path = `${SHOP_PATH}/${collection.slug}`;
  return { ...(await cmsMetadata(path, buildMetadata(path))), robots: SHOP_ROBOTS };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { collection: slug } = await params;
  const collection = shopCollection(slug);
  if (!collection) notFound();
  const path = `${SHOP_PATH}/${collection.slug}`;
  return (
    <CMSRoute path={path}>
      <ShopCollectionPage collection={collection} />
    </CMSRoute>
  );
}
