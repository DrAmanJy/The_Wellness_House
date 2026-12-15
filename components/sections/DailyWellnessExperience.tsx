"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ShoppingBag,
  Check,
  Sparkles,
  FlaskConical,
  ShieldCheck,
  Truck,
  ArrowRight,
  X,
} from "lucide-react";
import {
  STOREFRONT_PRODUCTS,
  toRitualFormulation,
  type StorefrontProduct,
  type WellnessCategory,
} from "@/lib/storefront-catalog";
import { formatPrice } from "@/lib/pricing";
import { useStore } from "@/context/store-context";
import { ProductVisual } from "@/components/product-visual";

const CATEGORIES: ("All" | WellnessCategory)[] = [
  "All",
  "Gummies",
  "Protein",
  "Recovery",
];

export const DailyWellnessExperience: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | WellnessCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat === "Gummies" || cat === "Protein" || cat === "Recovery") {
      setSelectedCategory(cat);
    }
  }, [searchParams]);

  const wellnessProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STOREFRONT_PRODUCTS.filter((p) => {
      if (p.section !== "wellness") return false;
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.benefit.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.activeIngredients.toLowerCase().includes(q) ||
        (p.flavour && p.flavour.toLowerCase().includes(q)) ||
        (p.format && p.format.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleQuickAdd = async (
    e: React.MouseEvent,
    product: StorefrontProduct,
  ) => {
    e.stopPropagation();
    if (addingSlug === product.slug) return;
    setAddingSlug(product.slug);
    const ok = await addToCart(toRitualFormulation(product), 1);
    setAddingSlug(null);
    if (ok) {
      setAddedSlug(product.slug);
      setTimeout(() => setAddedSlug(null), 1800);
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-24">
      {/* ── Hero Banner ──────────────────────────────────────────── */}
      <section className="bg-[#1F3A2E] text-[#F7F5EE] border-b border-[#162B22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-tight">
                Everyday Nutrition for{" "}
                <span className="text-[#CAD6BC]">Every Member</span> of Your
                Family.
              </h1>

              <p className="text-base sm:text-lg text-[#F7F5EE]/85 max-w-2xl leading-relaxed">
                From fruit-pectin multivitamin gummies and clean family protein
                powders to daily liver and recovery tablets—crafted for
                consistent, effortless routines.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#CAD6BC]">
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4" />
                  Lab-Tested Purity
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  No Prescription Required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4" />
                  Fast Doorstep Delivery
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#F7F5EE]/15 shadow-2xl bg-[#FAF8F3]">
                <Image
                  src="/images/hero-showcase.jpg"
                  alt="Daily Wellness gummies, protein powder canister, and nutrition bottles"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3A2E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F7F5EE]">
                  <span className="font-semibold bg-[#1F3A2E]/85 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-[#CAD6BC]/30">
                    9 Daily Formulations · Gummies, Protein &amp; Tablets
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Bar & Search ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1F3A2E]/12">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label =
                cat === "All"
                  ? "All Wellness (9)"
                  : cat === "Protein"
                    ? "Protein Powders (2)"
                    : cat === "Gummies"
                      ? "Gummies (5)"
                      : "Liver & Recovery (2)";
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#1F3A2E] text-[#F7F5EE]"
                      : "bg-[#FFFEFA] text-[#1E2421] border border-[#1F3A2E]/15 hover:border-[#1F3A2E]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#5E6661] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gummies, protein, or liver care..."
              aria-label="Search daily wellness products"
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#FFFEFA] border border-[#1F3A2E]/15 text-sm text-[#1E2421] placeholder:text-[#5E6661]/70 focus:outline-hidden focus:border-[#1F3A2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5E6661] hover:text-[#1E2421]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ── Product Grid ───────────────────────────────────────── */}
        {wellnessProducts.length === 0 ? (
          <div className="py-16 text-center bg-[#FFFEFA] rounded-2xl border border-[#1F3A2E]/10 mt-8">
            <p className="text-sm text-[#5E6661]">
              No Daily Wellness products match your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-[#1F3A2E] text-[#F7F5EE] text-xs font-semibold"
            >
              Show All 9 Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {wellnessProducts.map((product) => {
              const isAdding = addingSlug === product.slug;
              const isAdded = addedSlug === product.slug;
              return (
                <article
                  key={product.id}
                  onClick={() => router.push(`/wellness/${product.slug}`)}
                  className="group cursor-pointer bg-[#FFFEFA] rounded-2xl border border-[#1F3A2E]/12 hover:border-[#1F3A2E]/35 hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1F3A2E]/8">
                    <ProductVisual product={product} />

                    <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FFFEFA]/95 text-[#5E6661] border border-[#1F3A2E]/10">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {product.flavour && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F7F5EE] text-[#1F3A2E] border border-[#1F3A2E]/12">
                            {product.flavour}
                          </span>
                        )}
                        {product.format && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F7F5EE] text-[#5E6661] border border-[#1F3A2E]/12">
                            {product.format}
                          </span>
                        )}
                        <span className="text-[11px] text-[#5E6661]">
                          {product.packSize}
                        </span>
                      </div>

                      <h2 className="font-serif text-xl text-[#1E2421] font-medium group-hover:text-[#1F3A2E] transition-colors leading-snug">
                        {product.title}
                      </h2>

                      <p className="text-sm text-[#5E6661] leading-snug">
                        {product.benefit}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#1F3A2E]/8 flex items-center justify-between gap-3">
                      <span className="text-base font-semibold text-[#1E2421] tabular-nums">
                        {formatPrice(product.price)}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        disabled={isAdding}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                          isAdded
                            ? "bg-[#162B22] text-[#F7F5EE]"
                            : "bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE]"
                        }`}
                      >
                        {isAdding ? (
                          <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        ) : isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ── Cross-Link to Full Shop & Rx Pharmacy ────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FAF8F3] border border-[#1F3A2E]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              Need Prescription Medicines?
            </span>
            <h3 className="font-serif text-2xl text-[#1E2421] font-medium">
              Browse Our Full Pharmacy &amp; All 15 Products
            </h3>
            <p className="text-sm text-[#5E6661]">
              Visit our Shop page to filter by health need or order
              pharmacist-verified Rx medicines.
            </p>
          </div>

          <Link
            href="/shop"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE] text-sm font-semibold transition-colors"
          >
            <span>Go to Full Shop</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
