"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import {
  toRitualFormulation,
  type StorefrontProduct,
} from "@/lib/storefront-catalog";
import { formatPrice } from "@/lib/pricing";
import { useStore } from "@/context/store-context";
import { ProductVisual } from "@/components/product-visual";

export const WellnessRelatedCard: React.FC<{ product: StorefrontProduct }> = ({
  product,
}) => {
  const { addToCart } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdding) return;
    setIsAdding(true);
    const ok = await addToCart(toRitualFormulation(product), 1);
    setIsAdding(false);
    if (ok) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-[#1F3A2E]/12 hover:border-[#1F3A2E]/35 hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden">
      <Link
        href={`/wellness/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1F3A2E]/8 block"
      >
        <ProductVisual product={product} />

        <span className="absolute top-3 left-3 z-10 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50/95 text-[#1F3A2E] border border-[#1F3A2E]/20">
          No Prescription Needed
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {product.flavour && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F7F5EE] text-[#1F3A2E] border border-[#1F3A2E]/12">
                {product.flavour}
              </span>
            )}
            {product.format && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F7F5EE] text-[#3E4641] border border-[#1F3A2E]/12">
                {product.format}
              </span>
            )}
            <span className="text-[11px] text-[#3E4641]">
              {product.packSize}
            </span>
          </div>

          <Link href={`/wellness/${product.slug}`} className="block">
            <h3 className="font-serif text-lg sm:text-xl text-[#1E2421] font-medium group-hover:text-[#1F3A2E] transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>

          <p className="text-sm text-[#3E4641] leading-snug line-clamp-2">
            {product.benefit}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#1F3A2E]/8 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#1E2421] tabular-nums">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isAdding}
            className="px-4 py-2 rounded-xl bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE] text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            {isAdding ? (
              <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : justAdded ? (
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
    </div>
  );
};
