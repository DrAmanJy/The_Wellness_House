import React from "react";
import type { Metadata } from "next";
import { HomepageHero } from "@/components/sections/HomepageHero";
import { EditorialIntro } from "@/components/sections/EditorialIntro";
import { ShopByCollection } from "@/components/sections/ShopByCollection";
import { BestsellingProducts } from "@/components/sections/BestsellingProducts";
import { CinematicCategoryHero } from "@/components/video/CinematicCategoryHero";
import { HousePhilosophy } from "@/components/sections/HousePhilosophy";
import { SecondaryCategoryStory } from "@/components/sections/SecondaryCategoryStory";
import { WellnessJournalSection } from "@/components/sections/WellnessJournalSection";
import { FinalBrandStatement } from "@/components/sections/FinalBrandStatement";
import {
  published,
  posts,
  collectionProducts,
} from "@/server/modules/content/public";
import { metadata } from "@/server/modules/content/seo";
import { CmsSections } from "@/components/cms-renderer";

export async function generateMetadata(): Promise<Metadata> {
  const page = await published("pages", "home");
  const config = (await published("site-config", "global"))?.content;
  return page
    ? metadata(page, "/")
    : {
        title: config?.title || "The Wellness House",
        description: config?.description,
        alternates: { canonical: "/" },
      };
}

export default async function HomePage() {
  const custom = await published("pages", "home");
  if (custom)
    return (
      <CmsSections
        sections={custom.content.sections}
        products={await collectionProducts(custom.revision_id)}
      />
    );
  const BLOG_POSTS = await posts();
  const featuredCategoryFilm = (
    await published("collections", "weight-management")
  )?.content.film;

  return (
    <div className="space-y-20 sm:space-y-32 pb-24 sm:pb-32">
      <HomepageHero />
      <EditorialIntro />
      <ShopByCollection />
      <BestsellingProducts />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {featuredCategoryFilm && (
          <CinematicCategoryHero film={featuredCategoryFilm} />
        )}
      </section>
      <HousePhilosophy />
      <SecondaryCategoryStory />
      <WellnessJournalSection posts={BLOG_POSTS} />
      <FinalBrandStatement />
    </div>
  );
}
