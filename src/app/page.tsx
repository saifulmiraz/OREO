import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ShopByNeed } from "@/components/home/ShopByNeed";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FinderTeaser } from "@/components/home/FinderTeaser";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { OreoBox } from "@/components/home/OreoBox";
import { StoryStrip } from "@/components/home/StoryStrip";
import { Journal } from "@/components/home/Journal";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Cat food and cat care in Bangladesh",
  description:
    "Better food. Better care. Happier cats. Cat food, treats and litter delivered across Bangladesh, with cash on delivery.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <Hero />
      <TrustBar />
      <ShopByNeed />
      <FeaturedProducts />
      <FinderTeaser />
      <ShopByCategory />
      <OreoBox />
      <StoryStrip />
      <Journal />
    </>
  );
}
