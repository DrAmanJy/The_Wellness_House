"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Check,
  Tag,
  ShieldCheck,
} from "lucide-react";
import type { RitualFormulation } from "@/lib/types";
import type { StorefrontProduct } from "@/lib/storefront-catalog";
import type { ProductDetailProfile } from "@/lib/product-detail-data";
import { getRitualPrice } from "@/lib/pricing";
import { money, type SupplyVariant } from "@/lib/commerce";
import { getVariants } from "@/lib/variants-client";
import { useStore } from "@/context/store-context";
import { FeatureIcon } from "@/components/feature-icon";

interface Props {
  ritual: RitualFormulation;
  storefrontProduct?: StorefrontProduct;
  profile: ProductDetailProfile;
}

type InfoTabKey = "benefits" | "ingredients" | "nutrition";

export const WellnessProductInteractive: React.FC<Props> = ({
  ritual,
  storefrontProduct,
  profile,
}) => {
  const { addToCart } = useStore();
  const [variants, setVariants] = useState<SupplyVariant[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<InfoTabKey>("benefits");
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    getVariants(ritual.slug)
      .then(setVariants)
      .catch(() => {});
  }, [ritual.slug]);

  useEffect(() => {
    setActiveIndex(0);
    setQuantity(1);
    setActiveTab("benefits");
  }, [ritual.slug]);

  const gallery =
    profile.galleryImages.length > 0
      ? profile.galleryImages
      : [storefrontProduct?.imageUrl || ritual.imageUrl || "/images/hero-showcase.jpg"];

  const totalImages = gallery.length;
  const visibleThumbnails = gallery.slice(0, 5);
  const extraCount = Math.max(0, totalImages - 5);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalImages);
  };

  const standardVariant = variants.find((v) => v.supplyCode === "standard-30");
  const basePriceInr = storefrontProduct?.price ?? getRitualPrice(ritual.slug);
  const unitPriceMinor =
    standardVariant?.priceMinor ?? String(basePriceInr * 100);
  const sellingInr = Math.round(Number(unitPriceMinor) / 100);
  const hasValidDiscount = profile.mrpPrice > sellingInr;
  const actualSavings = hasValidDiscount ? profile.mrpPrice - sellingInr : 0;
  const mrpPriceMinor = String(profile.mrpPrice * 100);

  const handleAddToCart = async () => {
    if (isAdding) return;
    setIsAdding(true);
    const added = await addToCart(ritual, quantity, "standard-30");
    setIsAdding(false);
    if (added) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2200);
    }
  };

  const displayTitle = storefrontProduct?.title || ritual.title;

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      suppressHydrationWarning
    >
      {/* ═══════════════════════════════════════════════════════════
          LEFT COLUMN: STICKY IMAGE GALLERY
         ═══════════════════════════════════════════════════════════ */}
      <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3.5">
        <div className="relative aspect-square sm:aspect-[5/4] w-full rounded-2xl bg-white border border-[#DCD8CC] overflow-hidden flex items-center justify-center group">
          <Image
            src={gallery[activeIndex] || gallery[0]}
            alt={`${displayTitle} - image ${activeIndex + 1}`}
            fill
            priority={activeIndex === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={
              activeIndex < 2
                ? "object-contain p-5 transition-transform duration-300"
                : "object-cover transition-transform duration-300"
            }
          />

          {/* Slide Counter Pill */}
          <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-full bg-[#F7F5EE]/95 border border-[#DCD8CC] text-[11px] font-semibold text-[#1C221F] tabular-nums">
            {activeIndex + 1} / {totalImages}
          </span>

          {/* Left / Right Navigation Arrows */}
          {totalImages > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#DCD8CC] text-[#1C221F] hover:bg-[#1F3A2E] hover:text-white flex items-center justify-center shadow-xs transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 border border-[#DCD8CC] text-[#1C221F] hover:bg-[#1F3A2E] hover:text-white flex items-center justify-center shadow-xs transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* 5 Square Thumbnails Row */}
        <div className="grid grid-cols-5 gap-2.5">
          {visibleThumbnails.map((img, idx) => {
            const isFifthSlot = idx === 4 && extraCount > 0;
            const isActive = isFifthSlot
              ? activeIndex >= 4
              : activeIndex === idx;

            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => {
                  if (isFifthSlot && activeIndex >= 4) {
                    setActiveIndex((prev) =>
                      prev + 1 < totalImages ? prev + 1 : 4,
                    );
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                aria-label={`View gallery image ${idx + 1}`}
                className={`relative aspect-square rounded-xl overflow-hidden bg-white transition-all ${
                  isActive
                    ? "border-2 border-[#1F3A2E]"
                    : "border border-[#DCD8CC] opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${displayTitle} thumbnail ${idx + 1}`}
                  fill
                  sizes="120px"
                  className={idx < 2 ? "object-contain p-1.5" : "object-cover"}
                />
                {isFifthSlot && (
                  <div className="absolute inset-0 bg-[#1C221F]/55 flex items-center justify-center">
                    <span className="text-white text-sm font-bold tracking-tight">
                      +{extraCount}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT COLUMN: SINGLE-ITEM BUY BOX + EMBEDDED 3-TAB CARD
         ═══════════════════════════════════════════════════════════ */}
      <div className="lg:col-span-6 space-y-5">
        {/* Title, Sub-Tagline & 2-Line Description */}
        <div className="space-y-2">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1C221F] leading-[1.12]">
            {displayTitle}
          </h1>
          <p className="text-base sm:text-lg font-semibold text-[#1F3A2E]">
            {profile.tagline}
          </p>
          <p className="text-sm sm:text-[15px] text-[#5C6460] leading-relaxed">
            {profile.heroDescription}
          </p>
        </div>

        {/* 5-Column Icon Feature Strip with thin vertical dividers */}
        <div className="rounded-xl bg-white border border-[#DCD8CC] grid grid-cols-5 divide-x divide-[#DCD8CC] py-3">
          {profile.featureStrip.map((item) => (
            <div
              key={item.label}
              className="px-1.5 sm:px-2 flex flex-col items-center text-center gap-1.5"
            >
              <div className="w-8 h-8 rounded-full bg-[#EDF2EE] text-[#1F3A2E] flex items-center justify-center shrink-0">
                <FeatureIcon name={item.icon} className="w-4 h-4" />
              </div>
              <span className="text-[10px] sm:text-[11px] font-semibold text-[#1C221F] leading-tight">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Delivery & Quality Assurance Banner */}
        <div className="rounded-xl bg-[#EDF2EE] border border-[#1F3A2E]/25 px-4 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1F3A2E]">
          <Tag className="w-4 h-4 shrink-0" />
          <span>{profile.promoBanner}</span>
        </div>

        {/* Single Standard Unit Spec Tag (No 30/60-Day Supply Pack Cards) */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#DCD8CC] text-[#1C221F]">
            {profile.unitSpecTag}
          </span>
          {!storefrontProduct?.rxRequired ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#EDF2EE] text-[#1F3A2E] border border-[#1F3A2E]/20">
              No Prescription Needed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Rx Required</span>
            </span>
          )}
        </div>

        {/* Price & Serving Breakdown */}
        <div className="space-y-1 pt-1">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-3xl font-bold text-[#1C221F] tabular-nums">
              {money(unitPriceMinor)}
            </span>
            {hasValidDiscount && (
              <>
                <span className="text-base text-[#5C6460] line-through tabular-nums">
                  {money(mrpPriceMinor)}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EDF2EE] text-[#1F3A2E] border border-[#1F3A2E]/20">
                  Save ₹{actualSavings}
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C6460]">
            <span className="font-semibold text-[#1F3A2E]">
              {profile.perServingText}
            </span>
            <span>·</span>
            <span>(Inclusive of all taxes)</span>
          </div>
        </div>

        {/* Quantity Stepper + Add to Cart Row */}
        <div className="flex items-stretch gap-3 pt-1">
          <div className="inline-flex items-center rounded-xl bg-white border border-[#DCD8CC] shrink-0">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="w-11 h-12 flex items-center justify-center text-[#1C221F] hover:bg-[#F7F5EE] rounded-l-xl transition-colors disabled:opacity-40"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center text-sm font-bold text-[#1C221F] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-11 h-12 flex items-center justify-center text-[#1C221F] hover:bg-[#F7F5EE] rounded-r-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isAdding}
            className="flex-1 h-12 rounded-xl bg-[#1F3A2E] hover:bg-[#152920] text-white text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            {isAdding ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>ADDED TO CART</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO CART</span>
              </>
            )}
          </button>
        </div>

        {/* Embedded 3-Tab Info Card (Benefits | Ingredients | Nutrition Facts) */}
        <div className="rounded-2xl bg-white border border-[#DCD8CC] overflow-hidden mt-2">
          <div
            role="tablist"
            aria-label="Product summary tabs"
            className="grid grid-cols-3 border-b border-[#DCD8CC]"
          >
            {(
              [
                { key: "benefits", label: "Benefits" },
                { key: "ingredients", label: "Ingredients" },
                { key: "nutrition", label: "Nutrition Facts" },
              ] as { key: InfoTabKey; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3.5 px-2 text-xs sm:text-sm font-semibold transition-colors border-b-2 -mb-[1px] ${
                    active
                      ? "border-[#1F3A2E] text-[#1F3A2E] bg-[#FAF9F5]"
                      : "border-transparent text-[#5C6460] hover:text-[#1C221F]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-5">
            {activeTab === "benefits" && (
              <div className="space-y-4">
                {profile.embeddedBenefits.map((row) => (
                  <div key={row.title} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-[#EDF2EE] text-[#1F3A2E] flex items-center justify-center shrink-0 mt-0.5">
                      <FeatureIcon name={row.icon} className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C221F]">
                        {row.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5C6460] leading-snug">
                        {row.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "ingredients" && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C221F] mb-2">
                    Key Active Vitamins &amp; Minerals
                  </h3>
                  <ul className="space-y-1.5">
                    {profile.ingredientsList.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-sm text-[#1C221F]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1F3A2E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-[#DCD8CC] text-xs text-[#5C6460] leading-relaxed">
                  <strong className="text-[#1C221F]">Clean-Label Base: </strong>
                  {profile.cleanBaseIngredients}
                </div>
              </div>
            )}

            {activeTab === "nutrition" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs border-b border-[#DCD8CC] pb-2">
                  <span className="font-bold uppercase tracking-wider text-[#1C221F]">
                    Supplement Facts
                  </span>
                  <span className="text-[#5C6460]">
                    Serving: {profile.servingSizeLabel}
                  </span>
                </div>
                <div className="max-h-60 overflow-y-auto pr-1">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#DCD8CC] text-[#5C6460]">
                        <th className="py-1.5 font-semibold">Nutrient</th>
                        <th className="py-1.5 font-semibold">Amount</th>
                        <th className="py-1.5 font-semibold text-right">
                          % RDA
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DCD8CC]/60">
                      {profile.supplementFacts.map((row) => (
                        <tr key={row.nutrient}>
                          <td className="py-2 font-medium text-[#1C221F]">
                            {row.nutrient}
                          </td>
                          <td className="py-2 text-[#5C6460] tabular-nums">
                            {row.amountPerServing}
                          </td>
                          <td className="py-2 text-right font-semibold text-[#1F3A2E] tabular-nums">
                            {row.rdaPercent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
