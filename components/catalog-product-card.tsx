"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { CatalogProduct } from "@/data/products";
import { useStore } from "@/context/store-context";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";

interface CatalogProductCardProps {
  product: CatalogProduct;
  onRequireRx?: (product: CatalogProduct) => void;
}

export const CatalogProductCard: React.FC<CatalogProductCardProps> = ({
  product,
  onRequireRx,
}) => {
  const { addToCart, rxUploads, setIsRxUploadModalOpen } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const attachedRx = rxUploads[product.slug] || rxUploads["general"];

  const handleAction = async () => {
    if (product.rxRequired && !attachedRx) {
      if (onRequireRx) {
        onRequireRx(product);
      } else {
        setIsRxUploadModalOpen(true);
      }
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
    <article className="group flex flex-col">
      {/* Soft Stone Image Frame — image switches only on image hover */}
      <Link
        href={`/wellness/${product.slug}`}
        className="group/image relative aspect-square w-full bg-[#EFECE4] rounded-lg p-6 overflow-hidden flex items-center justify-center"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-contain p-5 transition-all duration-500 ease-out group-hover/image:scale-105 ${
            product.hoverImage ? "group-hover/image:opacity-0" : ""
          }`}
        />
        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-5 opacity-0 transition-all duration-500 ease-out group-hover/image:opacity-100 group-hover/image:scale-105"
          />
        )}
      </Link>

      {/* Left-Aligned Unboxed Typography */}
      <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            {product.rxRequired && (
              <span className="bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-sm text-[11px] font-medium">
                Rx Required
              </span>
            )}
            <span className="text-xs text-[#5C6460]">
              {product.flavourOrFormat} • {product.packSize}
            </span>
          </div>

          <Link href={`/wellness/${product.slug}`} className="block">
            <h3 className="font-sans text-base font-semibold text-[#1C221F] group-hover:text-[#1F3A2E] transition-colors">
              {product.name}
            </h3>
          </Link>

          {product.saltComposition && (
            <p className="text-xs font-medium text-[#1F3A2E]">
              {product.saltComposition}
            </p>
          )}

          <p className="text-sm text-[#5C6460] leading-snug">
            {product.benefit}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#1C221F] tabular-nums">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.mrp && product.mrp > product.price && (
              <span className="text-sm text-[#5C6460] line-through tabular-nums">
                ₹{product.mrp.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAction}
            disabled={isAdding}
            className={`w-full py-2.5 text-sm font-medium rounded-md transition-colors cursor-pointer disabled:opacity-60 ${
              product.rxRequired
                ? "border border-[#1C221F] text-[#1C221F] hover:bg-[#1F3A2E] hover:text-[#F7F5EE] hover:border-[#1F3A2E]"
                : justAdded
                  ? "bg-[#152920] text-[#F7F5EE]"
                  : "bg-[#1F3A2E] text-[#F7F5EE] hover:bg-[#152920]"
            }`}
          >
            {isAdding
              ? "Adding..."
              : justAdded
                ? "Added to Cart"
                : product.rxRequired
                  ? attachedRx
                    ? "Order (Rx Attached)"
                    : "Upload Rx & Order"
                  : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
};
