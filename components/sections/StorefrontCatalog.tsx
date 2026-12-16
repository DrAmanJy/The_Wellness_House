"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS_DATA } from "@/data/products";
import { COLLECTIONS_DATA } from "@/data/collections";
import { CatalogProductCard } from "@/components/catalog-product-card";
import {
  TallProductSpotlight,
  WideProductSpotlight,
} from "@/components/ProductSpotlightCard";
import { useStore } from "@/context/store-context";

type ShopFilterKey =
  | "all"
  | "daily-wellness"
  | "gummies"
  | "protein-powders"
  | "liver-recovery"
  | "medicines";

const SHOP_FILTER_TABS: { key: ShopFilterKey; label: string }[] = [
  { key: "all", label: "All Products" },
  { key: "daily-wellness", label: "Daily Wellness" },
  { key: "gummies", label: "Gummies" },
  { key: "protein-powders", label: "Protein Powders" },
  { key: "liver-recovery", label: "Liver & Recovery" },
  { key: "medicines", label: "Medicines (Rx)" },
];

export const StorefrontCatalog: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setIsRxUploadModalOpen } = useStore();

  const urlFilter = useMemo<ShopFilterKey>(() => {
    const raw = searchParams.get("category") ?? "";
    const rx = searchParams.get("rx");
    if (raw === "daily-wellness" || raw === "wellness") return "daily-wellness";
    if (raw === "gummies") return "gummies";
    if (raw === "protein-powders" || raw === "protein-recovery")
      return "protein-powders";
    if (raw === "liver-recovery") return "liver-recovery";
    if (raw === "medicines" || Boolean(rx)) return "medicines";
    return "all";
  }, [searchParams]);

  const [activeFilter, setActiveFilter] = useState<ShopFilterKey>(urlFilter);
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    setActiveFilter(urlFilter);
  }, [urlFilter]);

  const handleSelectFilter = (tab: ShopFilterKey) => {
    setActiveFilter(tab);
    if (tab === "all") {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${tab}`, { scroll: false });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (p: (typeof PRODUCTS_DATA)[number]) => {
    if (!normalizedQuery) return true;
    return (
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.benefit.toLowerCase().includes(normalizedQuery) ||
      p.subtitle.toLowerCase().includes(normalizedQuery) ||
      p.flavourOrFormat.toLowerCase().includes(normalizedQuery) ||
      (p.saltComposition &&
        p.saltComposition.toLowerCase().includes(normalizedQuery))
    );
  };

  const kidsMultivitaminProduct = useMemo(
    () => PRODUCTS_DATA.find((p) => p.slug === "kids-multivitamin-gummies"),
    [],
  );
  const shilajitProduct = useMemo(
    () => PRODUCTS_DATA.find((p) => p.slug === "shilajit-gummies"),
    [],
  );
  const liverDetoxProduct = useMemo(
    () => PRODUCTS_DATA.find((p) => p.slug === "liver-detox-tablet"),
    [],
  );
  const momsDhaProduct = useMemo(
    () => PRODUCTS_DATA.find((p) => p.slug === "moms-dha-protein-powder"),
    [],
  );

  const heroGroupProducts = useMemo(
    () =>
      [
        kidsMultivitaminProduct,
        shilajitProduct,
        momsDhaProduct,
        liverDetoxProduct,
      ].filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [
      kidsMultivitaminProduct,
      shilajitProduct,
      momsDhaProduct,
      liverDetoxProduct,
    ],
  );

  const wellnessProducts = useMemo(() => {
    if (activeFilter === "medicines") return [];
    return PRODUCTS_DATA.filter((p) => {
      if (p.department !== "daily-wellness") return false;
      if (
        activeFilter === "gummies" ||
        activeFilter === "protein-powders" ||
        activeFilter === "liver-recovery"
      ) {
        if (p.collectionSlug !== activeFilter) return false;
      }
      return matchesSearch(p);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilter, normalizedQuery]);

  const medicineProducts = useMemo(() => {
    if (
      activeFilter === "daily-wellness" ||
      activeFilter === "gummies" ||
      activeFilter === "protein-powders" ||
      activeFilter === "liver-recovery"
    ) {
      return [];
    }
    return PRODUCTS_DATA.filter(
      (p) => p.department === "medicines" && matchesSearch(p),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilter, normalizedQuery]);

  const showCuratedWellnessGrid =
    (activeFilter === "all" || activeFilter === "daily-wellness") &&
    !normalizedQuery &&
    Boolean(kidsMultivitaminProduct) &&
    Boolean(shilajitProduct) &&
    wellnessProducts.length >= 9;

  const wellnessCollections = COLLECTIONS_DATA.filter(
    (c) => c.department === "daily-wellness",
  );
  const medicineCollections = COLLECTIONS_DATA.filter(
    (c) => c.department === "medicines",
  );

  const nothingFound =
    wellnessProducts.length === 0 && medicineProducts.length === 0;

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F] pb-24">
      {/* ── 1. Top Promotional Hero Banner ─────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-8">
        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#E6ECE7] via-[#EFECE4] to-[#E8E2D5] border border-[#DCD8CC] p-8 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C221F] font-normal leading-[1.1] tracking-tight">
              Get 10% OFF + Free Delivery on{" "}
              <span className="italic font-normal text-[#1F3A2E]">
                Daily Wellness
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#5C6460] max-w-xl leading-relaxed">
              Use code <span className="font-semibold text-[#1C221F]">WELLNESS10</span>{" "}
              at checkout • Valid on all gummies, proteins &amp; recovery formulas
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  handleSelectFilter("daily-wellness");
                  document
                    .getElementById("daily-wellness")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Explore Daily Wellness</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/medicines"
                className="inline-flex items-center gap-2 rounded-md border border-[#1C221F] text-[#1C221F] hover:bg-[#F7F5EE]/70 px-5 py-3 text-sm font-medium transition-colors"
              >
                <span>Pharmacy (Rx)</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {heroGroupProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/wellness/${item.slug}`}
                  className="group rounded-xl bg-[#F7F5EE]/90 border border-[#DCD8CC] p-3 flex flex-col items-center gap-2 hover:border-[#1F3A2E]/40 transition-colors"
                >
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[#1C221F] text-center line-clamp-1">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Centered Filter Tabs & Search Bar ───────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-7 border-b border-[#DCD8CC]">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0">
            {SHOP_FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleSelectFilter(tab.key)}
                  className={`whitespace-nowrap px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1F3A2E] text-[#F7F5EE] border border-[#1F3A2E]"
                      : "bg-[#FFFFFF] text-[#1C221F] border border-[#DCD8CC] hover:bg-[#EFECE4]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full xl:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#5C6460] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product, nutrient, or symptom..."
              aria-label="Search by product, nutrient, or symptom"
              className="w-full pl-10 pr-9 py-2.5 rounded-md border border-[#DCD8CC] bg-[#FFFFFF] text-sm text-[#1C221F] placeholder:text-[#5C6460]/70 focus:outline-none focus:border-[#1F3A2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6460] hover:text-[#1C221F]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Empty State ────────────────────────────────────────── */}
      {nothingFound && (
        <section className="max-w-7xl mx-auto px-6 py-20 text-center space-y-4">
          <h2 className="font-serif text-2xl text-[#1C221F]">
            No products matched &ldquo;{searchQuery}&rdquo;
          </h2>
          <p className="text-sm text-[#5C6460]">
            Try clearing your search or switching product categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              handleSelectFilter("all");
            }}
            className="rounded-md bg-[#1F3A2E] text-[#F7F5EE] px-5 py-2.5 text-sm font-medium hover:bg-[#152920] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </section>
      )}

      {/* ── 3. Daily Wellness & Nutrition Grid with Spotlights ─── */}
      {wellnessProducts.length > 0 && (
        <section
          id="daily-wellness"
          className="max-w-7xl mx-auto px-6 pt-12 lg:pt-14 scroll-mt-24 space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCD8CC] pb-5">
            <div className="space-y-1.5">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C221F]">
                Daily Wellness &amp; Nutrition
              </h2>
              <p className="text-sm text-[#5C6460]">
                Plant-based gummies, family proteins, and liver recovery
                formulas—no prescription required.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs">
              {wellnessCollections.map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  className="text-[#5C6460] hover:text-[#1F3A2E] underline underline-offset-4 decoration-[#DCD8CC] hover:decoration-[#1F3A2E] transition-colors"
                >
                  {c.serifItalicHighlight}
                </Link>
              ))}
              <Link
                href="/daily-wellness"
                className="inline-flex items-center gap-1 font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5"
              >
                <span>Open Daily Wellness</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {showCuratedWellnessGrid &&
          kidsMultivitaminProduct &&
          shilajitProduct ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {/* Row 1: First 3 Gummy Cards */}
              {wellnessProducts.slice(0, 3).map((product) => (
                <CatalogProductCard key={product.id} product={product} />
              ))}

              {/* Row 2: Wide Kids Multivitamin Spotlight (2 cols) + Eye Care Gummies (1 col) */}
              <WideProductSpotlight product={kidsMultivitaminProduct} />
              <CatalogProductCard product={wellnessProducts[4]} />

              {/* Row 3: Shilajit Gummies + Kids Protein + Mom's DHA Protein */}
              <CatalogProductCard product={wellnessProducts[3]} />
              <CatalogProductCard product={wellnessProducts[5]} />
              <CatalogProductCard product={wellnessProducts[6]} />

              {/* Row 4: Tall Shilajit Spotlight + Liver Detox Tablets + After-Alcohol Recovery Tablets */}
              <TallProductSpotlight product={shilajitProduct} />
              <CatalogProductCard product={wellnessProducts[7]} />
              <CatalogProductCard product={wellnessProducts[8]} />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {wellnessProducts.map((product) => (
                <CatalogProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── 4. Prescription Medicines (Pharmacy) Section ────────── */}
      {medicineProducts.length > 0 && (
        <section
          id="prescription-medicines"
          className="max-w-7xl mx-auto px-6 pt-16 lg:pt-20 scroll-mt-24 space-y-10"
        >
          <div className="bg-[#EFECE4] border border-[#DCD8CC] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-3xl text-[#1C221F]">
                Prescription Medicines (Pharmacy)
              </h2>
              <p className="text-sm text-[#5C6460] leading-relaxed">
                Dispensed strictly against a valid doctor&apos;s prescription.
                Verified by licensed pharmacists before dispatch.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                {medicineCollections.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/collections/${c.slug}`}
                    className="text-[#5C6460] hover:text-[#1F3A2E] underline underline-offset-4 decoration-[#DCD8CC] hover:decoration-[#1F3A2E] transition-colors"
                  >
                    {c.serifItalicHighlight}
                  </Link>
                ))}
                <Link
                  href="/medicines"
                  className="inline-flex items-center gap-1 font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5"
                >
                  <span>Open Pharmacy Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsRxUploadModalOpen(true)}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Upload Prescription (Rx)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {medicineProducts.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
