"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Pill,
} from "lucide-react";
import { useStore, type CartItem } from "@/context/store-context";
import { money } from "@/lib/commerce";
import { getStorefrontProductBySlug } from "@/lib/storefront-catalog";
import { ProductVisual } from "@/components/product-visual";

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    removeFromCart,
    updateCartQuantity,
    cartCount,
    buyBag,
    showToast,
  } = useStore();

  const [buying, setBuying] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const subtotal = cartItems.every((i) => i.priceMinor !== null)
    ? cartItems
        .reduce((n, i) => n + BigInt(i.priceMinor!) * BigInt(i.quantity), 0n)
        .toString()
    : null;

  const isRxItem = (item: CartItem) => {
    const prod = getStorefrontProductBySlug(item.ritual.slug);
    return Boolean(prod?.rxRequired);
  };

  const wellnessItems = cartItems.filter((item) => !isRxItem(item));
  const rxItems = cartItems.filter((item) => isRxItem(item));

  async function proceed() {
    if (buying) return;
    setBuying(true);
    try {
      await buyBag();
    } catch (e) {
      showToast(
        "Unable to continue",
        e instanceof Error ? e.message : "Try again",
        "error",
      );
    } finally {
      setBuying(false);
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  const renderCartItem = (item: CartItem, isRx: boolean) => {
    const { ritual, quantity, variantId, priceMinor, available } = item;
    const storefrontProd = getStorefrontProductBySlug(ritual.slug);

    return (
      <motion.li
        key={variantId}
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.2 }}
        className="py-4 border-b border-[#1F3A2E]/8 last:border-b-0 overflow-hidden"
      >
        <div className="flex gap-3.5">
          {/* Thumbnail */}
          <Link
            href={`/wellness/${ritual.slug}`}
            onClick={() => setIsCartOpen(false)}
            className="w-20 h-20 rounded-xl overflow-hidden bg-[#F7F5EE] border border-[#1F3A2E]/10 shrink-0 block"
          >
            {storefrontProd ? (
              <ProductVisual product={storefrontProd} />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-[#5E6661]">
                Item
              </div>
            )}
          </Link>

          {/* Details */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div className="space-y-1">
              <Link
                href={`/wellness/${ritual.slug}`}
                onClick={() => setIsCartOpen(false)}
                className="text-left text-sm font-semibold text-[#1E2421] hover:text-[#1F3A2E] transition-colors line-clamp-1 block"
              >
                {storefrontProd?.title || ritual.title}
              </Link>

              {storefrontProd?.flavour && (
                <p className="text-xs text-[#5E6661]">{storefrontProd.flavour}</p>
              )}
              {storefrontProd?.format && (
                <p className="text-xs text-[#5E6661]">{storefrontProd.format}</p>
              )}

              {isRx && (
                <div className="pt-0.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-300">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Rx Pending Verification</span>
                  </span>
                </div>
              )}

              {!available && (
                <p className="text-xs text-red-700">Currently unavailable</p>
              )}
            </div>

            <div className="flex items-end justify-between mt-2.5">
              {/* Quantity Controls */}
              <div className="inline-flex items-center border border-[#1F3A2E]/15 rounded-lg overflow-hidden bg-[#F7F5EE]/70">
                <button
                  type="button"
                  onClick={() => updateCartQuantity(variantId, quantity - 1)}
                  className="w-7 h-7 flex items-center justify-center hover:bg-[#1F3A2E]/10 text-[#1F3A2E] transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 h-7 flex items-center justify-center text-xs font-semibold text-[#1E2421] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateCartQuantity(variantId, quantity + 1)}
                  className="w-7 h-7 flex items-center justify-center hover:bg-[#1F3A2E]/10 text-[#1F3A2E] transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Price & Remove */}
              <div className="text-right space-y-0.5">
                <span className="text-sm font-semibold text-[#1E2421] tabular-nums block">
                  {money(
                    priceMinor === null
                      ? null
                      : (BigInt(priceMinor) * BigInt(quantity)).toString(),
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCart(variantId)}
                  className="text-[11px] text-[#5E6661] hover:text-red-700 transition-colors underline underline-offset-2"
                  aria-label={`Remove ${ritual.title} from cart`}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.li>
    );
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-[#1E2421]/45 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              ref={drawerRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="w-screen max-w-[460px] bg-[#FFFEFA] shadow-2xl flex flex-col border-l border-[#1F3A2E]/10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-heading"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-[#1F3A2E]/10 flex items-center justify-between shrink-0 bg-[#F7F5EE]/60">
                <h2
                  id="cart-heading"
                  className="text-base font-semibold text-[#1E2421]"
                >
                  Your Cart
                  {cartCount > 0 && (
                    <span className="text-[#5E6661] font-normal ml-1.5">
                      ({cartCount})
                    </span>
                  )}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 -mr-1.5 rounded-full text-[#5E6661] hover:text-[#1E2421] transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Item List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-16">
                    <div className="w-16 h-16 rounded-full bg-[#F7F5EE] flex items-center justify-center">
                      <ShoppingBag className="w-6 h-6 text-[#5E6661] stroke-[1.5]" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-serif text-xl text-[#1E2421]">
                        Your cart is empty
                      </p>
                      <p className="text-sm text-[#5E6661] max-w-[260px] leading-relaxed">
                        Browse our Daily Wellness supplements or Prescription
                        Medicines to get started.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#1F3A2E] text-[#F7F5EE] text-sm font-semibold rounded-xl hover:bg-[#162B22] transition-colors"
                    >
                      <span>Shop Products</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Section 1: Wellness Items */}
                    {wellnessItems.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 pb-2 border-b border-[#1F3A2E]/12">
                          <Sparkles className="w-4 h-4 text-[#1F3A2E]" />
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F3A2E]">
                            Wellness Items ({wellnessItems.length})
                          </h3>
                        </div>
                        <ul>
                          <AnimatePresence initial={false}>
                            {wellnessItems.map((item) =>
                              renderCartItem(item, false),
                            )}
                          </AnimatePresence>
                        </ul>
                      </div>
                    )}

                    {/* Section 2: Prescription Items (Rx Pending Verification) */}
                    {rxItems.length > 0 && (
                      <div className="rounded-2xl bg-amber-50/50 border border-amber-300/70 p-4">
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-amber-300/60">
                          <div className="flex items-center gap-2">
                            <Pill className="w-4 h-4 text-amber-800" />
                            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                              Prescription Items (Rx Pending Verification)
                            </h3>
                          </div>
                        </div>
                        <ul>
                          <AnimatePresence initial={false}>
                            {rxItems.map((item) => renderCartItem(item, true))}
                          </AnimatePresence>
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Footer / Checkout & Medical Disclaimer */}
              <div className="shrink-0 border-t border-[#1F3A2E]/10 bg-[#FFFEFA] p-6 space-y-4">
                {cartItems.length > 0 && (
                  <>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#1E2421]">Subtotal</span>
                        <span className="text-base font-semibold text-[#1E2421] tabular-nums">
                          {money(subtotal)}
                        </span>
                      </div>
                      <p className="text-xs text-[#5E6661]">
                        Shipping &amp; taxes calculated at checkout
                      </p>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        disabled={buying}
                        onClick={proceed}
                        className="w-full py-3.5 bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE] text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        <span>{buying ? "Please wait…" : "Proceed to Checkout"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsCartOpen(false)}
                        className="w-full py-2.5 text-xs font-semibold text-[#1F3A2E] hover:text-[#162B22] transition-colors"
                      >
                        Continue Shopping
                      </button>
                    </div>
                  </>
                )}

                {/* Medical Disclaimer */}
                <p className="text-[11px] text-[#5E6661] leading-relaxed border-t border-[#1F3A2E]/8 pt-3">
                  <strong>Medical Disclaimer:</strong> Daily wellness
                  supplements are not intended to diagnose, treat, cure, or
                  prevent any disease. Prescription (Rx) medicines are dispensed
                  only after pharmacist verification of a valid doctor&apos;s
                  prescription.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
