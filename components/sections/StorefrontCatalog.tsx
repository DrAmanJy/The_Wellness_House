"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Check, ArrowRight, X } from "lucide-react";
import {
  STOREFRONT_PRODUCTS,
  toRitualFormulation,
  type StorefrontProduct,
} from "@/lib/storefront-catalog";
import { formatPrice } from "@/lib/pricing";
import { useStore } from "@/context/store-context";
import { RxUploadModal } from "@/components/rx-upload-modal";

type FilterPillKey =
  | "all"
  | "daily-wellness"
  | "gummies"
  | "protein"
  | "recovery"
  | "rx";

const FILTER_PILLS: { key: FilterPillKey; label: string }[] = [
  { key: "all", label: "All (15)" },
  { key: "daily-wellness", label: "Daily Wellness" },
  { key: "gummies", label: "Gummies" },
  { key: "protein", label: "Protein" },
  { key: "recovery", label: "Liver & Recovery" },
  { key: "rx", label: "Medicines (Rx)" },
];

/** Indian vegetarian green-dot square indicator */
const VegIndicator: React.FC = () => (
  <span
    title="100% Vegetarian"
    aria-label="Vegetarian formulation"
    className="w-4 h-4 rounded-[3px] border border-[#15803D] bg-white/95 flex items-center justify-center shrink-0"
  >
    <span className="w-2 h-2 rounded-full bg-[#15803D]" />
  </span>
);

export const StorefrontCatalog: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart, setIsRxUploadModalOpen } = useStore();

  const [activeFilter, setActiveFilter] = useState<FilterPillKey>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    const w = searchParams.get("wellness");
    const r = searchParams.get("rx");
    if (w === "Gummies") setActiveFilter("gummies");
    else if (w === "Protein") setActiveFilter("protein");
    else if (w === "Recovery") setActiveFilter("recovery");
    else if (r) setActiveFilter("rx");
  }, [searchParams]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = useCallback(
    (p: StorefrontProduct) => {
      if (!normalizedQuery) return true;
      return (
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.benefit.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.activeIngredients.toLowerCase().includes(normalizedQuery) ||
        (p.flavour && p.flavour.toLowerCase().includes(normalizedQuery)) ||
        (p.format && p.format.toLowerCase().includes(normalizedQuery))
      );
    },
    [normalizedQuery],
  );

  const wellnessProducts = useMemo(() => {
    if (activeFilter === "rx") return [];
    return STOREFRONT_PRODUCTS.filter((p) => {
      if (p.section !== "wellness") return false;
      if (activeFilter === "gummies" && p.category !== "Gummies") return false;
      if (activeFilter === "protein" && p.category !== "Protein") return false;
      if (activeFilter === "recovery" && p.category !== "Recovery") return false;
      return matchesSearch(p);
    });
  }, [activeFilter, matchesSearch]);

  const rxProducts = useMemo(() => {
    if (
      activeFilter === "daily-wellness" ||
      activeFilter === "gummies" ||
      activeFilter === "protein" ||
      activeFilter === "recovery"
    ) {
      return [];
    }
    return STOREFRONT_PRODUCTS.filter((p) => {
      if (p.section !== "rx") return false;
      return matchesSearch(p);
    });
  }, [activeFilter, matchesSearch]);

  const handleQuickAdd = async (
    e: React.MouseEvent,
    product: StorefrontProduct,
  ) => {
    e.stopPropagation();
    if (addingSlug === product.slug) return;
    setAddingSlug(product.slug);
    const ok = await addToCart(toRitualFormulation(product), 1, "standard-30");
    setAddingSlug(null);
    if (ok) {
      setAddedSlug(product.slug);
      setTimeout(() => setAddedSlug(null), 1800);
    }
  };

  const showSpotlights =
    (activeFilter === "all" || activeFilter === "daily-wellness") &&
    normalizedQuery === "" &&
    wellnessProducts.length === 9;

  const shilajitProduct = STOREFRONT_PRODUCTS.find(
    (p) => p.slug === "shilajit-gummies",
  );

  const renderProductCard = (product: StorefrontProduct) => {
    const isAdding = addingSlug === product.slug;
    const isAdded = addedSlug === product.slug;
    const isRx = product.rxRequired;

    const variantLine = product.flavour
      ? `${product.flavour} • ${product.packSize}`
      : `${product.format || "Tablets"} • ${product.packSize}`;

    return (
      <article
        key={product.id}
        onClick={() => router.push(`/wellness/${product.slug}`)}
        className="group cursor-pointer flex flex-col"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] w-full rounded-2xl bg-[#EFECE4] overflow-hidden flex items-center justify-center">
          <Image
            src={product.imageUrl || "/images/hero-showcase.jpg"}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
          />

          {/* Top-Left Badge */}
          {isRx ? (
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FEF3C7] text-[#92400E]">
              Rx Required
            </span>
          ) : (
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E3ECE5] text-[#1F3A2E]">
              {product.isBestseller ? "BESTSELLER" : "NO RX NEEDED"}
            </span>
          )}

          {/* Top-Right Vegetarian Green-Dot Symbol for Wellness Supplements */}
          {!isRx && (
            <div className="absolute top-3 right-3 z-10">
              <VegIndicator />
            </div>
          )}
        </div>

        {/* Clean Left-Aligned Details (No Ratings) */}
        <div className="pt-3.5 flex-1 flex flex-col justify-between gap-2">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#1C221F] group-hover:text-[#1F3A2E] transition-colors leading-snug">
              {product.title}
            </h3>
            <p className="text-xs text-[#5C6460] line-clamp-1">
              {product.benefit}
            </p>
            <p className="text-[11px] text-[#5C6460]/90 font-medium">
              {variantLine}
            </p>
          </div>

          {/* Bottom Action Row */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-bold text-[#1C221F] tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.mrpPrice && (
                <span className="text-xs text-[#5C6460] line-through tabular-nums">
                  {formatPrice(product.mrpPrice)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => handleQuickAdd(e, product)}
              disabled={isAdding}
              className="rounded-full px-4 py-1.5 text-xs font-medium bg-[#1F3A2E] text-white hover:bg-[#152920] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
            >
              {isAdding ? (
                <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isAdded ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add to Cart</span>
              )}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#F7F5EE] pb-24 space-y-10 sm:space-y-12">
      <RxUploadModal />

      {/* ═══════════════════════════════════════════════════════════
          1. TOP PROMOTIONAL HERO BANNER
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#E6ECE7] via-[#EDF2EE] to-[#F3EFE6] border border-[#DCD8CC] px-6 py-10 sm:py-12 text-center overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1C221F] leading-tight">
              Get 10% OFF + Free Delivery on Daily Wellness
            </h1>
            <p className="text-sm sm:text-base text-[#5C6460]">
              Use code <strong className="text-[#1F3A2E]">WELLNESS10</strong> at
              checkout • Valid on all gummies, proteins &amp; recovery packs
            </p>
          </div>

          {/* Center Product Group Visual */}
          <div className="relative mx-auto mt-7 max-w-xl aspect-[16/8] rounded-2xl overflow-hidden border border-[#DCD8CC] bg-white shadow-sm">
            <Image
              src="/images/hero-showcase.jpg"
              alt="The Wellness House multivitamin gummy jars and protein canisters"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          </div>

          {/* Overlapping / Centered Pill CTA */}
          <div className="-mt-6 relative z-20 flex justify-center">
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("daily-wellness")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="rounded-full bg-[#1F3A2E] hover:bg-[#152920] text-white px-7 py-3.5 text-xs font-bold tracking-wider uppercase shadow-md transition-colors cursor-pointer"
            >
              SHOP DAILY WELLNESS
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2. CENTERED PILL FILTER BAR & INLINE SEARCH
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Horizontal Scrollable Pill Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 lg:flex-wrap lg:justify-center flex-1">
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill.key;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setActiveFilter(pill.key)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1F3A2E] text-white border border-[#1F3A2E]"
                      : "bg-white border border-[#DCD8CC] text-[#1C221F] hover:border-[#1F3A2E]"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Compact Expandable Inline Search */}
          <div className="flex items-center justify-end shrink-0">
            <div
              className={`relative transition-all duration-200 ${
                searchExpanded || searchQuery ? "w-full lg:w-72" : "w-full lg:w-64"
              }`}
            >
              <Search className="w-4 h-4 text-[#5C6460] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchExpanded(true)}
                onBlur={() => setSearchExpanded(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product, nutrient, or symptom..."
                aria-label="Search by product, nutrient, or symptom"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#DCD8CC] text-xs sm:text-sm text-[#1C221F] placeholder:text-[#5C6460] focus:outline-hidden focus:border-[#1F3A2E]"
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
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. DAILY WELLNESS 4-COLUMN BENTO GRID (ITEMS 1–9)
         ═══════════════════════════════════════════════════════════ */}
      {activeFilter !== "rx" && (
        <section
          id="daily-wellness"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C221F]">
                Daily Wellness &amp; Nutrition
              </h2>
              <p className="text-sm text-[#5C6460]">
                Everyday gummies, family proteins &amp; recovery tablets — no
                prescription required.
              </p>
            </div>
            <span className="text-xs font-medium text-[#5C6460]">
              Showing {wellnessProducts.length} products
            </span>
          </div>

          {wellnessProducts.length === 0 ? (
            <div className="py-12 text-center rounded-2xl bg-white border border-[#DCD8CC]">
              <p className="text-sm text-[#5C6460]">
                No Daily Wellness products match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setSearchQuery("");
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#1F3A2E] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : showSpotlights ? (
            /* Exact 12-Cell 4-Col Bento Layout (9 Products + 2-Col Spotlight + 1-Col Promo) */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
              {/* Row 1: Items 1-4 */}
              {wellnessProducts.slice(0, 4).map(renderProductCard)}

              {/* Row 2: Item 5 + 2-Column Wide Spotlight Card + Item 6 */}
              {renderProductCard(wellnessProducts[4])}

              <div className="sm:col-span-2 lg:col-span-2 rounded-2xl bg-[#1F3A2E] text-[#F7F5EE] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
                <div className="space-y-4 sm:max-w-[55%]">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#F7F5EE]">
                    Everyday Health Made Simple.
                  </h3>
                  <p className="text-sm text-[#F7F5EE]/85 leading-relaxed">
                    Clean, pectin-based gummies &amp; family nutrition crafted
                    for daily routines.
                  </p>
                  <Link
                    href="/daily-wellness"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F7F5EE] hover:bg-white text-[#1F3A2E] px-5 py-2.5 text-xs font-bold transition-colors"
                  >
                    <span>Explore Wellness</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="relative w-full sm:w-44 aspect-square rounded-xl overflow-hidden bg-[#F7F5EE]/10 border border-[#F7F5EE]/15 shrink-0">
                  <Image
                    src="/images/editorial/introducing-kids-gummies.jpg"
                    alt="Daily wellness pectin gummies"
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              </div>

              {renderProductCard(wellnessProducts[5])}

              {/* Row 3: Item 7 + Item 8 + 1-Column Full-Bleed Shilajit Promo Card + Item 9 */}
              {renderProductCard(wellnessProducts[6])}
              {renderProductCard(wellnessProducts[7])}

              {shilajitProduct && (
                <div
                  onClick={() =>
                    router.push(`/wellness/${shilajitProduct.slug}`)
                  }
                  className="relative min-h-[340px] rounded-2xl overflow-hidden cursor-pointer group border border-[#DCD8CC]"
                >
                  <Image
                    src="/images/editorial/shilajit-promo.jpg"
                    alt="Shilajit Gummies"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#1C221F]/70 via-[#1C221F]/20 to-[#1C221F]/65" />

                  <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                    <h3 className="font-serif text-2xl font-bold text-white leading-tight max-w-[190px]">
                      Pure Strength. Daily Stamina.
                    </h3>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, shilajitProduct)}
                        className="rounded-full bg-white hover:bg-[#F7F5EE] text-[#1C221F] px-4 py-2 text-xs font-bold shadow-md transition-colors cursor-pointer"
                      >
                        Add to Cart — {formatPrice(shilajitProduct.price)}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {renderProductCard(wellnessProducts[8])}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
              {wellnessProducts.map(renderProductCard)}
            </div>
          )}
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════
          4. PRESCRIPTION MEDICINES (PHARMACY) SECTION (ITEMS 10–15)
         ═══════════════════════════════════════════════════════════ */}
      {rxProducts.length > 0 && (
        <section
          id="prescription-medicines"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 pt-6 border-t border-[#DCD8CC] space-y-8"
        >
          {/* Warm-Tinted Pharmacy Header Bar */}
          <div className="bg-[#EFECE4] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#DCD8CC]">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C221F]">
                Prescription Medicines (Pharmacy)
              </h2>
              <p className="text-sm text-[#5C6460]">
                Dispensed strictly against a valid doctor&apos;s prescription.
                Verified by our licensed pharmacist before dispatch.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsRxUploadModalOpen(true)}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F3A2E] hover:bg-[#152920] text-white px-5 py-3 text-xs font-bold transition-colors cursor-pointer"
            >
              <span>Upload Prescription (Rx)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
            {rxProducts.map(renderProductCard)}
          </div>
        </section>
      )}
    </div>
  );
};
