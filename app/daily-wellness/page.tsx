"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS_DATA, type CollectionSlug } from "@/data/products";
import { CatalogProductCard } from "@/components/catalog-product-card";
import { WideProductSpotlight } from "@/components/ProductSpotlightCard";

type WellnessTab = "all" | "gummies" | "protein-powders" | "liver-recovery";

const WELLNESS_TABS: { key: WellnessTab; label: string }[] = [
  { key: "all", label: "All Wellness" },
  { key: "gummies", label: "Gummies" },
  { key: "protein-powders", label: "Protein Powders" },
  { key: "liver-recovery", label: "Liver & Recovery" },
];

export default function DailyWellnessPage() {
  const [activeTab, setActiveTab] = useState<WellnessTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const allWellness = useMemo(
    () => PRODUCTS_DATA.filter((p) => p.department === "daily-wellness"),
    [],
  );

  const kidsMultivitaminProduct = useMemo(
    () => allWellness.find((p) => p.slug === "kids-multivitamin-gummies"),
    [allWellness],
  );
  const momsDhaProduct = useMemo(
    () => allWellness.find((p) => p.slug === "moms-dha-protein-powder"),
    [allWellness],
  );
  const liverDetoxProduct = useMemo(
    () => allWellness.find((p) => p.slug === "liver-detox-tablet"),
    [allWellness],
  );

  const heroProducts = useMemo(
    () =>
      [
        allWellness.find((p) => p.slug === "kids-multivitamin-gummies"),
        allWellness.find((p) => p.slug === "woman-multivitamin-gummies"),
        momsDhaProduct,
        liverDetoxProduct,
      ].filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [allWellness, momsDhaProduct, liverDetoxProduct],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allWellness.filter((p) => {
      if (
        activeTab !== "all" &&
        p.collectionSlug !== (activeTab as CollectionSlug)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.benefit.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.flavourOrFormat.toLowerCase().includes(q)
      );
    });
  }, [allWellness, activeTab, searchQuery]);

  const showEditorialSpotlights =
    activeTab === "all" &&
    !searchQuery.trim() &&
    Boolean(kidsMultivitaminProduct) &&
    Boolean(momsDhaProduct) &&
    Boolean(liverDetoxProduct) &&
    filteredProducts.length >= 9;

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F] pb-24">
      {/* ── Unique Daily Wellness Hero Banner ──────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-8">
        <div className="rounded-2xl overflow-hidden bg-[#1F3A2E] text-[#F7F5EE] grid lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 lg:p-14 flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
                Daily nutrition, crafted for{" "}
                <span className="italic font-normal text-[#C8DDD0]">
                  consistent habits.
                </span>
              </h1>
              <p className="text-sm lg:text-base text-[#D4DFD9] leading-relaxed">
                Plant-based fruit pectin gummies, family protein blends, and
                daily recovery formulas—formulated without gelatin or synthetic
                dyes.
              </p>
            </div>

            {/* 3 Clean Architectural Spec Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 text-xs text-[#E5EDE8]">
              <div className="py-3 sm:pr-4 font-medium">
                100% Vegetarian Pectin
              </div>
              <div className="py-3 sm:px-4 font-medium">
                FSSAI &amp; GMP Certified
              </div>
              <div className="py-3 sm:pl-4 font-medium">
                No Prescription Needed
              </div>
            </div>

            {/* Quick Collection Jump Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <Link
                href="/collections/gummies"
                className="inline-flex items-center gap-1 font-medium text-[#F7F5EE] border-b border-[#C8DDD0] pb-0.5 hover:opacity-80 transition-opacity"
              >
                <span>Gummies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/collections/protein-powders"
                className="inline-flex items-center gap-1 font-medium text-[#F7F5EE] border-b border-[#C8DDD0] pb-0.5 hover:opacity-80 transition-opacity"
              >
                <span>Protein Powders</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/collections/liver-recovery"
                className="inline-flex items-center gap-1 font-medium text-[#F7F5EE] border-b border-[#C8DDD0] pb-0.5 hover:opacity-80 transition-opacity"
              >
                <span>Liver &amp; Recovery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[420px] bg-[#EFECE4] overflow-hidden">
            <Image
              src="/images/banners/hero-family-showcase.jpg"
              alt="The Wellness House daily wellness studio collection"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1C221F]/65 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 z-10 grid grid-cols-4 gap-2">
              {heroProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/wellness/${item.slug}`}
                  className="bg-[#F7F5EE]/95 backdrop-blur rounded-md p-2 border border-[#DCD8CC] flex flex-col items-center gap-1 hover:bg-white transition-colors"
                >
                  <div className="relative w-full aspect-square">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#1C221F] text-center line-clamp-1">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Category & Search Bar ──────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DCD8CC] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {WELLNESS_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F3A2E] text-[#F7F5EE] border border-[#1F3A2E]"
                      : "bg-white border border-[#DCD8CC] text-[#1C221F] hover:border-[#1F3A2E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#5C6460] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, flavour, or health goal..."
              aria-label="Search by product, flavour, or health goal"
              className="w-full pl-9 pr-8 py-2 rounded-md bg-white border border-[#DCD8CC] text-xs sm:text-sm text-[#1C221F] placeholder:text-[#5C6460] focus:outline-hidden focus:border-[#1F3A2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6460] hover:text-[#1C221F]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Product Grid with Data-Driven Spotlights ───────────── */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#DCD8CC] rounded-lg">
            <p className="text-sm text-[#5C6460]">
              No Daily Wellness products match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2.5 rounded-md bg-[#1F3A2E] text-[#F7F5EE] text-xs font-medium cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : showEditorialSpotlights &&
          kidsMultivitaminProduct &&
          momsDhaProduct &&
          liverDetoxProduct ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {/* Row 1: Kids, Women's, Men's Multivitamin Gummies */}
            {filteredProducts.slice(0, 3).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}

            {/* Row 2: Wide Kids Multivitamin Spotlight + Shilajit Gummies */}
            <WideProductSpotlight product={kidsMultivitaminProduct} />
            <CatalogProductCard product={filteredProducts[3]} />

            {/* Row 3: Eye Care Gummies, Kids Protein Powder, Mom's DHA Protein Powder */}
            {filteredProducts.slice(4, 7).map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}

            {/* Row 4: Wide Mom's DHA Protein Spotlight + Liver Detox Tablets */}
            <WideProductSpotlight product={momsDhaProduct} />
            <CatalogProductCard product={filteredProducts[7]} />

            {/* Row 5: After-Alcohol Recovery Tablets + Wide Liver Detox Spotlight */}
            <CatalogProductCard product={filteredProducts[8]} />
            <WideProductSpotlight product={liverDetoxProduct} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── Bottom "How We Formulate" Editorial Strip ──────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-8">
        <div className="border-t border-[#DCD8CC] pt-12">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1C221F] font-normal mb-8">
            How We Formulate
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t border-[#DCD8CC] pt-5 space-y-2">
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                01 / Plant-Based Pectin
              </div>
              <p className="text-sm text-[#5C6460] leading-relaxed">
                Our gummies use natural citrus fruit pectin instead of animal
                gelatin—holding clean texture and digesting gently.
              </p>
            </div>

            <div className="border-t border-[#DCD8CC] pt-5 space-y-2">
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                02 / Honest Daily Dosages
              </div>
              <p className="text-sm text-[#5C6460] leading-relaxed">
                Every vitamin, mineral, and botanical active is dosed sensibly
                for consistent everyday family nutrition.
              </p>
            </div>

            <div className="border-t border-[#DCD8CC] pt-5 space-y-2">
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                03 / Batch Lab-Tested
              </div>
              <p className="text-sm text-[#5C6460] leading-relaxed">
                Independently verified in accredited laboratories for active
                potency, purity, and heavy-metal safety.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
