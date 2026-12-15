"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import type { RitualFormulation } from "@/lib/types";
import type { StorefrontProduct } from "@/lib/storefront-catalog";
import type { ProductDetailProfile } from "@/lib/product-detail-data";
import { getRitualPrice } from "@/lib/pricing";
import { useStore } from "@/context/store-context";
import { FeatureIcon } from "@/components/feature-icon";

export const WellnessProductSections: React.FC<{
  ritual: RitualFormulation;
  storefrontProduct?: StorefrontProduct;
  profile: ProductDetailProfile;
}> = ({ ritual, storefrontProduct, profile }) => {
  const { addToCart } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const unitPrice = storefrontProduct?.price ?? getRitualPrice(ritual.slug);

  const handleQuickAdd = async () => {
    if (isAdding) return;
    setIsAdding(true);
    const ok = await addToCart(ritual, 1, "standard-30");
    setIsAdding(false);
    if (ok) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* ═══════════════════════════════════════════════════════════
          2. EDITORIAL HEALTH STORY & SCIENCE STATS SECTION
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Full-Width Rounded Lifestyle Banner */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-[#DCD8CC] bg-[#EDF2EE]">
          <Image
            src={profile.lifestyleBannerUrl}
            alt="Family morning wellness nutrition"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        {/* 2-Column Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C221F] leading-[1.18]">
              {profile.editorialHeadlineLead}{" "}
              <span className="text-[#1F3A2E]">
                {profile.editorialHeadlineHighlight}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#5C6460] leading-relaxed">
            <p>{profile.editorialParagraphs[0]}</p>
            <p>{profile.editorialParagraphs[1]}</p>
          </div>
        </div>

        {/* 4-Card Stat & Quality Proof Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profile.statProofCards.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white border border-[#DCD8CC] p-6 space-y-2"
            >
              <div className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2E] tabular-nums">
                {stat.metric}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1C221F]">
                {stat.label}
              </div>
              <p className="text-sm text-[#5C6460] leading-snug">
                {stat.caption}
              </p>
            </div>
          ))}
        </div>

        {/* 3-Column Everyday Pain-Point Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profile.painPointCards.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white border border-[#DCD8CC] p-4 space-y-4"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EDF2EE]">
                <Image
                  src={card.imageUrl}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="px-1 pb-1 space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-[#1C221F]">
                  {card.title}
                </h3>
                <p className="text-sm text-[#5C6460] leading-relaxed">
                  {card.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 2-Column Visual Comparison Chart Card */}
        <div className="rounded-3xl bg-white border border-[#DCD8CC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1F3A2E]">
              Daily Nutrient Coverage
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C221F] leading-tight">
              {profile.chartHeadline}
            </h3>
            <p className="text-sm sm:text-base text-[#5C6460] leading-relaxed">
              {profile.chartDescription}
            </p>

            {/* Legend */}
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-semibold">
              <span className="inline-flex items-center gap-2 text-[#1F3A2E]">
                <span className="w-3 h-3 rounded-full bg-[#1F3A2E]" />
                {profile.chartPositiveLabel}
              </span>
              <span className="inline-flex items-center gap-2 text-[#B86B4B]">
                <span className="w-3 h-3 rounded-full bg-[#C58B71]" />
                {profile.chartNegativeLabel}
              </span>
            </div>
          </div>

          {/* Minimal SVG Line Chart */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FAF9F5] border border-[#DCD8CC] p-4 sm:p-6">
              <svg
                viewBox="0 0 560 220"
                className="w-full h-auto"
                role="img"
                aria-label="Daily micronutrient coverage comparison chart"
              >
                {/* Horizontal Subtle Grid Lines */}
                {[40, 85, 130, 175].map((y) => (
                  <line
                    key={y}
                    x1="40"
                    y1={y}
                    x2="530"
                    y2={y}
                    stroke="#DCD8CC"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                ))}

                {/* Y-axis labels */}
                <text x="10" y="44" fill="#5C6460" fontSize="10">
                  100%
                </text>
                <text x="16" y="134" fill="#5C6460" fontSize="10">
                  50%
                </text>
                <text x="22" y="179" fill="#5C6460" fontSize="10">
                  20%
                </text>

                {/* Unfilled Diet Gap (Dipping Warm Terracotta Line) */}
                <path
                  d="M 55 110 C 145 100, 210 140, 290 152 C 370 164, 440 168, 515 158"
                  fill="none"
                  stroke="#C58B71"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* With Daily Multivitamin (Smooth Steady Forest Green Line) */}
                <path
                  d="M 55 110 C 140 72, 220 56, 290 52 C 370 48, 445 46, 515 44"
                  fill="none"
                  stroke="#1F3A2E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* End Dots */}
                <circle cx="515" cy="44" r="5" fill="#1F3A2E" />
                <circle cx="515" cy="158" r="5" fill="#C58B71" />

                {/* X-axis Time Labels */}
                <text x="45" y="202" fill="#5C6460" fontSize="11" fontWeight="600">
                  Morning
                </text>
                <text x="195" y="202" fill="#5C6460" fontSize="11" fontWeight="600">
                  Midday
                </text>
                <text x="345" y="202" fill="#5C6460" fontSize="11" fontWeight="600">
                  Afternoon
                </text>
                <text x="482" y="202" fill="#5C6460" fontSize="11" fontWeight="600">
                  Evening
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. "INTRODUCING [PRODUCT]" & NUMBERED 01–04 SUPPORT SECTION
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1C221F] leading-tight">
            {profile.introducingTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#5C6460]">
            {profile.introducingSubtitle}
          </p>
        </div>

        {/* Wide Editorial Product Hero Banner */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-[#DCD8CC] bg-[#EDF2EE]">
          <Image
            src={profile.introducingBannerUrl}
            alt={profile.introducingTitle}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>

        {/* 2x2 Numbered Feature Section in Deep Forest Green */}
        <div className="rounded-3xl bg-[#1F3A2E] text-[#F7F5EE] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Intro Block */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#F7F5EE]">
              {profile.supportIntroHeading}
            </h3>
            <p className="text-sm sm:text-base text-[#F7F5EE]/80 leading-relaxed">
              {profile.supportIntroSubtitle}
            </p>
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={isAdding}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F7F5EE] hover:bg-white text-[#1F3A2E] text-sm font-bold transition-colors cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart — ₹{unitPrice}</span>
                </>
              )}
            </button>
          </div>

          {/* Right 2x2 Numbered Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.numberedSupportCards.map((card) => (
              <div
                key={card.number}
                className="rounded-2xl bg-[#F7F5EE]/8 border border-[#F7F5EE]/15 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-bold text-[#CAD6BC]">
                    {card.number}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#F7F5EE]/12 text-[#CAD6BC] flex items-center justify-center">
                    <FeatureIcon name={card.icon} className="w-4 h-4" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#F7F5EE]">
                    {card.title}
                  </h4>
                  <p className="text-sm text-[#F7F5EE]/80 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4. "KEY INGREDIENTS. EACH WITH A PURPOSE." (3x2 HAIRLINE GRID)
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C221F] leading-tight">
            {profile.ingredientsGridTitle}
          </h2>
        </div>

        <div className="rounded-2xl bg-white border border-[#DCD8CC] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {profile.keyIngredientCells.map((cell, idx) => (
            <div
              key={`${cell.title}-${idx}`}
              className="p-6 sm:p-7 border-b border-r border-[#DCD8CC] last:border-b-0 space-y-3"
              style={{ borderColor: "#DCD8CC" }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F3A2E]">
                  {cell.categoryTag}
                </span>
                <div className="w-9 h-9 rounded-full bg-[#EDF2EE] text-[#1F3A2E] flex items-center justify-center shrink-0">
                  <FeatureIcon name={cell.icon} className="w-4 h-4" />
                </div>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#1C221F]">
                {cell.title}
              </h3>

              <p className="text-sm text-[#5C6460] leading-relaxed">
                {cell.benefit}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
