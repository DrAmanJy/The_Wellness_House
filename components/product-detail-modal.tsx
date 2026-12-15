"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Check,
  ShieldCheck,
  ShoppingBag,
  Clock,
  Archive,
  AlertCircle,
} from "lucide-react";
import { useStore } from "@/context/store-context";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";
import { formatPrice } from "@/lib/pricing";
import { ProductVisual } from "@/components/product-visual";

export const ProductDetailModal: React.FC = () => {
  const { selectedProductSlug, setSelectedProductSlug, addToCart } = useStore();

  const [isAdding, setIsAdding] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const product = selectedProductSlug
    ? getStorefrontProductBySlug(selectedProductSlug)
    : undefined;

  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedProductSlug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProductSlug) {
        setSelectedProductSlug(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProductSlug, setSelectedProductSlug]);

  useEffect(() => {
    if (selectedProductSlug) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProductSlug]);

  if (!product) return null;

  const handleAdd = async () => {
    if (isAdding) return;
    setIsAdding(true);
    const ritualObj = toRitualFormulation(product);
    const ok = await addToCart(ritualObj, 1);
    setIsAdding(false);
    if (ok) {
      setSelectedProductSlug(null);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#1E2421]/55 backdrop-blur-xs"
          onClick={() => setSelectedProductSlug(null)}
        />

        <div className="min-h-screen px-4 py-8 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="relative z-10 w-full max-w-4xl bg-[#FFFEFA] rounded-3xl border border-[#1F3A2E]/12 shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedProductSlug(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#F7F5EE] text-[#1E2421] hover:bg-[#1F3A2E] hover:text-[#F7F5EE] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Visual Column */}
              <div className="md:col-span-5 bg-[#F7F5EE] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#1F3A2E]/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFFEFA] text-[#5E6661] border border-[#1F3A2E]/10">
                    {product.category}
                  </span>
                </div>

                <div className="relative aspect-square w-full my-4 rounded-2xl overflow-hidden bg-[#FFFEFA] border border-[#1F3A2E]/8">
                  {product.galleryImages && product.galleryImages.length > 0 ? (
                    <Image
                      src={
                        product.galleryImages[activeImageIdx] ||
                        product.galleryImages[0]
                      }
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-contain p-3"
                    />
                  ) : (
                    <ProductVisual product={product} />
                  )}
                </div>

                {product.galleryImages && product.galleryImages.length > 1 && (
                  <div className="flex items-center gap-2 mb-3">
                    {product.galleryImages.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`relative w-14 h-14 rounded-xl overflow-hidden bg-[#FFFEFA] border transition-all ${
                          activeImageIdx === idx
                            ? "border-[#1F3A2E] ring-2 ring-[#1F3A2E]/25"
                            : "border-[#1F3A2E]/12 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${product.title} view ${idx + 1}`}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-1.5 text-xs text-[#5E6661]">
                  <div className="flex items-center justify-between">
                    <span>Pack Size</span>
                    <span className="font-semibold text-[#1E2421]">
                      {product.packSize}
                    </span>
                  </div>
                  {product.flavour && (
                    <div className="flex items-center justify-between">
                      <span>Flavour</span>
                      <span className="font-semibold text-[#1E2421]">
                        {product.flavour}
                      </span>
                    </div>
                  )}
                  {product.format && (
                    <div className="flex items-center justify-between">
                      <span>Format</span>
                      <span className="font-semibold text-[#1E2421]">
                        {product.format}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-7 p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
                <div>
                  <h2
                    id="product-modal-title"
                    className="font-serif text-2xl sm:text-3xl text-[#1E2421] font-medium leading-tight pr-8"
                  >
                    {product.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#1F3A2E] font-medium mt-1.5">
                    {product.benefit}
                  </p>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-2xl font-semibold text-[#1E2421] tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-[#5E6661]">
                      Inclusive of all taxes · {product.packSize}
                    </span>
                  </div>
                </div>

                {/* Active Ingredients */}
                <div className="p-3.5 rounded-xl bg-[#F7F5EE] border border-[#1F3A2E]/10">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5E6661] mb-1">
                    Key Composition
                  </div>
                  <p className="text-sm text-[#1E2421] font-medium">
                    {product.activeIngredients}
                  </p>
                </div>

                {/* Full Benefit Breakdown */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5E6661] mb-2.5">
                    Full Benefit Breakdown
                  </h3>
                  <ul className="space-y-2">
                    {product.fullBenefitBreakdown.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#1E2421]/90 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#1F3A2E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dosage & Storage Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-[#1F3A2E]/10 bg-[#FFFEFA]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1F3A2E] mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Dosage &amp; Usage Guide</span>
                    </div>
                    <p className="text-xs text-[#5E6661] leading-relaxed">
                      {product.dosageGuide}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-[#1F3A2E]/10 bg-[#FFFEFA]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1F3A2E] mb-1">
                      <Archive className="w-3.5 h-3.5" />
                      <span>Storage Instructions</span>
                    </div>
                    <p className="text-xs text-[#5E6661] leading-relaxed">
                      {product.storageInstructions}
                    </p>
                  </div>
                </div>

                {/* Pharmacist Verification Notice for Rx Medicines */}
                {product.rxRequired && (
                  <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300/80 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-950 leading-relaxed">
                      <strong className="block mb-0.5">
                        Doctor&apos;s Prescription Required
                      </strong>
                      This medicine is dispensed strictly against a valid
                      doctor&apos;s prescription. Our licensed pharmacy team
                      verifies every Rx order before dispatch.
                    </div>
                  </div>
                )}

                {/* Precautions */}
                <div className="flex items-start gap-2 text-xs text-[#5E6661] leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-[#5E6661] shrink-0 mt-0.5" />
                  <span>{product.precautions}</span>
                </div>

                {/* Action Button */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={isAdding}
                    className="flex-1 py-3.5 px-6 rounded-xl bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE] text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
                  >
                    {isAdding ? (
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <ShoppingBag className="w-4 h-4" />
                    )}
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
