import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RitualFormulation } from "@/lib/types";
import { getStorefrontProductBySlug } from "@/lib/storefront-catalog";
import {
  getProductDetailProfile,
  getSafeDailyWellnessRecommendations,
} from "@/lib/product-detail-data";
import { WellnessProductInteractive } from "@/components/wellness-product-interactive";
import { WellnessProductSections } from "@/components/wellness-product-sections";
import { WellnessRelatedCard } from "@/components/wellness-related-card";

export function WellnessProductDossier({
  ritual,
  isPreview = false,
}: {
  ritual: RitualFormulation;
  isPreview?: boolean;
}) {
  const storefrontProduct = getStorefrontProductBySlug(ritual.slug);
  const profile = getProductDetailProfile(ritual.slug);
  const relatedWellnessProducts = getSafeDailyWellnessRecommendations(
    ritual.slug,
  );
  const isRx = Boolean(storefrontProduct?.rxRequired);

  return (
    <div className="bg-[#F7F5EE] pb-24 space-y-16 sm:space-y-20">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-[#5C6460]"
        >
          <Link href="/" className="hover:text-[#1F3A2E] transition-colors">
            Home
          </Link>
          <span className="text-[#DCD8CC]">/</span>
          <Link
            href={isRx ? "/shop#prescription-medicines" : "/daily-wellness"}
            className="hover:text-[#1F3A2E] transition-colors"
          >
            {isRx ? "Medicines (Rx)" : "Daily Wellness"}
          </Link>
          <span className="text-[#DCD8CC]">/</span>
          <span className="text-[#1C221F] font-semibold truncate">
            {storefrontProduct?.title || ritual.title}
          </span>
        </nav>
      </div>

      {/* 1. Hero Section (2-Column Buy Box + Embedded Tabs) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isPreview ? (
          <div className="space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#1C221F]">
              {storefrontProduct?.title || ritual.title}
            </h1>
            <p className="text-[#5C6460]">
              {storefrontProduct?.benefit || ritual.subtitle}
            </p>
          </div>
        ) : (
          <div suppressHydrationWarning>
            <WellnessProductInteractive
              ritual={ritual}
              storefrontProduct={storefrontProduct}
              profile={profile}
            />
          </div>
        )}
      </div>

      {/* 2-4. Editorial Story, Stats, Pain-Points, Chart, Introducing, 01-04 Grid, 3x2 Nutrients */}
      <WellnessProductSections
        ritual={ritual}
        storefrontProduct={storefrontProduct}
        profile={profile}
      />

      {/* 5. "You May Also Like" — Non-Rx Daily Wellness Cross-Sells Only */}
      {relatedWellnessProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-10 border-t border-[#DCD8CC]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1F3A2E]">
                Pair With Daily Nutrition
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C221F] mt-1">
                You May Also Like
              </h2>
            </div>
            <Link
              href="/daily-wellness"
              className="text-sm font-semibold text-[#1F3A2E] hover:text-[#152920] flex items-center gap-1.5 transition-colors shrink-0"
            >
              <span>View Daily Wellness</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedWellnessProducts.map((prod) => (
              <WellnessRelatedCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
