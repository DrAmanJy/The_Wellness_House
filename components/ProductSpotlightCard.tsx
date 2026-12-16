"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store-context";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";

interface ProductSpotlightProps {
  product: Product;
}

export const WideProductSpotlight: React.FC<ProductSpotlightProps> = ({
  product,
}) => {
  const { addToCart, setIsRxUploadModalOpen } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const theme = product.spotlightTheme ?? "forest";

  const containerThemeClass =
    theme === "stone"
      ? "bg-[#EFECE4] text-[#1C221F] border border-[#DCD8CC]"
      : theme === "terracotta"
        ? "bg-[#9E5A3C] text-[#F7F5EE]"
        : "bg-[#1F3A2E] text-[#F7F5EE]";

  const labelClass =
    theme === "stone" ? "text-[#1F3A2E]" : "text-[#C8DDD0]";

  const subtitleClass =
    theme === "stone" ? "text-[#5C6460]" : "text-[#E5EDE8]";

  const buttonClass =
    theme === "stone"
      ? "bg-[#1F3A2E] text-[#F7F5EE] hover:bg-[#152920]"
      : "bg-[#F7F5EE] text-[#1F3A2E] hover:bg-white";

  const handleAdd = async () => {
    if (product.rxRequired) {
      setIsRxUploadModalOpen(true);
      return;
    }
    if (isAdding) return;
    setIsAdding(true);
    const sf = getStorefrontProductBySlug(product.slug);
    if (sf) {
      const ok = await addToCart(toRitualFormulation(sf), 1, "standard-30");
      if (ok) {
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1800);
      }
    }
    setIsAdding(false);
  };

  return (
    <article
      className={`lg:col-span-2 rounded-xl overflow-hidden grid md:grid-cols-12 ${containerThemeClass}`}
    >
      <div className="md:col-span-7 p-7 lg:p-9 flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <p
            className={`text-[11px] font-medium uppercase tracking-[0.14em] ${labelClass}`}
          >
            {product.flavourOrFormat} • {product.packSize}
          </p>

          <Link href={`/wellness/${product.slug}`} className="block group">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal leading-tight group-hover:opacity-90 transition-opacity">
              {product.spotlightTitle || product.name}
            </h3>
          </Link>

          <p className={`text-sm leading-relaxed max-w-md ${subtitleClass}`}>
            {product.spotlightSubtitle || product.benefit}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={handleAdd}
            disabled={isAdding}
            className={`rounded-md px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer disabled:opacity-60 ${buttonClass}`}
          >
            {justAdded
              ? "Added to Bag"
              : isAdding
                ? "Adding..."
                : `Add to Cart — ₹${product.price.toLocaleString("en-IN")}`}
          </button>

          <Link
            href={`/wellness/${product.slug}`}
            className={`text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-80 ${
              theme === "stone" ? "text-[#1F3A2E]" : "text-[#F7F5EE]"
            }`}
          >
            View Formulation
          </Link>
        </div>
      </div>

      <Link
        href={`/wellness/${product.slug}`}
        className="md:col-span-5 relative min-h-[240px] bg-[#EFECE4] flex items-center justify-center p-4 overflow-hidden group"
      >
        {product.bannerImage && (
          <Image
            src={product.bannerImage}
            alt={product.spotlightTitle || product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#EFECE4]/80 via-[#EFECE4]/35 to-[#EFECE4]/40"
        />
        <div className="relative z-10 w-44 h-44 sm:w-48 sm:h-48 rounded-lg bg-[#F7F5EE]/90 border border-[#DCD8CC]/80 p-3 shadow-sm flex items-center justify-center">
          <div className="relative w-full h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="200px"
              className="object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </Link>
    </article>
  );
};

export const TallProductSpotlight: React.FC<ProductSpotlightProps> = ({
  product,
}) => {
  const { addToCart, setIsRxUploadModalOpen } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.rxRequired) {
      setIsRxUploadModalOpen(true);
      return;
    }
    if (isAdding) return;
    setIsAdding(true);
    const sf = getStorefrontProductBySlug(product.slug);
    if (sf) {
      const ok = await addToCart(toRitualFormulation(sf), 1, "standard-30");
      if (ok) {
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1800);
      }
    }
    setIsAdding(false);
  };

  return (
    <article className="col-span-1 rounded-xl overflow-hidden relative min-h-[380px] flex flex-col justify-between p-6 bg-[#1C221F] group">
      <Image
        src={product.bannerImage || product.image}
        alt={product.spotlightTitle || product.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Top and Bottom Legibility Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#1C221F]/80 via-[#1C221F]/20 to-[#1C221F]/85"
      />

      {/* Top Editorial Copy */}
      <Link
        href={`/wellness/${product.slug}`}
        className="relative z-10 space-y-1.5 text-[#F7F5EE]"
      >
        <h3 className="font-serif text-2xl font-normal leading-tight">
          {product.spotlightTitle || product.name}
        </h3>
        <p className="text-xs text-[#E5EDE8] leading-relaxed line-clamp-2">
          {product.benefit}
        </p>
      </Link>

      {/* Bottom Frosted Cream Mini-Bar */}
      <div className="relative z-10 bg-[#F7F5EE]/95 backdrop-blur rounded-lg p-3 flex items-center justify-between gap-3 border border-[#DCD8CC]/70">
        <Link
          href={`/wellness/${product.slug}`}
          className="flex items-center gap-2.5 min-w-0"
        >
          <div className="relative w-11 h-11 rounded-md bg-[#EFECE4] shrink-0 overflow-hidden p-1">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="48px"
              className="object-contain p-0.5"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1C221F] truncate">
              {product.name}
            </p>
            <p className="text-xs font-medium text-[#1F3A2E]">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleAdd}
          disabled={isAdding}
          className="shrink-0 rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-60"
        >
          {justAdded ? "Added" : isAdding ? "..." : "Add"}
        </button>
      </div>
    </article>
  );
};
