"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, ShoppingBag, Upload } from "lucide-react";
import { useStore, type CartItem } from "@/context/store-context";
import { PRODUCTS_DATA, type Product } from "@/data/products";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 49;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    cartCount,
    rxUploads,
    attachRxFile,
    buyBag,
    showToast,
  } = useStore();

  const [buying, setBuying] = useState(false);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoDraft, setPromoDraft] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [addingPairSlug, setAddingPairSlug] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const rxInputRef = useRef<HTMLInputElement>(null);

  const attachedRx = rxUploads["general"];

  const getCatalogProduct = (item: CartItem): Product | undefined =>
    PRODUCTS_DATA.find((p) => p.slug === item.ritual.slug);

  const getUnitPriceRupees = (item: CartItem): number => {
    if (item.priceMinor !== null && item.priceMinor !== undefined) {
      return Number(item.priceMinor) / 100;
    }
    return getCatalogProduct(item)?.price ?? 0;
  };

  const wellnessItems = useMemo(
    () =>
      cartItems.filter((item) => {
        const prod = getCatalogProduct(item);
        const sf = getStorefrontProductBySlug(item.ritual.slug);
        return !(prod?.rxRequired || sf?.rxRequired);
      }),
    [cartItems],
  );

  const rxItems = useMemo(
    () =>
      cartItems.filter((item) => {
        const prod = getCatalogProduct(item);
        const sf = getStorefrontProductBySlug(item.ritual.slug);
        return Boolean(prod?.rxRequired || sf?.rxRequired);
      }),
    [cartItems],
  );

  const wellnessCount = useMemo(
    () => wellnessItems.reduce((sum, item) => sum + item.quantity, 0),
    [wellnessItems],
  );

  const rxCount = useMemo(
    () => rxItems.reduce((sum, item) => sum + item.quantity, 0),
    [rxItems],
  );

  const wellnessSubtotal = useMemo(
    () =>
      wellnessItems.reduce(
        (sum, item) => sum + getUnitPriceRupees(item) * item.quantity,
        0,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [wellnessItems],
  );

  const rxSubtotal = useMemo(
    () =>
      rxItems.reduce(
        (sum, item) => sum + getUnitPriceRupees(item) * item.quantity,
        0,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rxItems],
  );

  const subtotal = wellnessSubtotal + rxSubtotal;
  const discount = appliedPromo === "WELLNESS10" ? wellnessSubtotal * 0.1 : 0;
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

  const deliveryProgressPct = Math.min(
    100,
    (subtotal / FREE_DELIVERY_THRESHOLD) * 100,
  );
  const amountRemainingForFreeDelivery = Math.max(
    0,
    Math.ceil(FREE_DELIVERY_THRESHOLD - subtotal),
  );

  const pairedSuggestions = useMemo(() => {
    if (cartItems.length < 1 || cartItems.length > 2) return [];
    const inCartSlugs = new Set(cartItems.map((i) => i.ritual.slug));
    const priorityOrder = [
      "eye-care-gummies",
      "kids-protein-powder",
      "liver-detox-tablet",
      "shilajit-gummies",
      "after-alcohol-tablet",
    ];
    const nonRx = PRODUCTS_DATA.filter(
      (p) => !p.rxRequired && !inCartSlugs.has(p.slug),
    );
    nonRx.sort((a, b) => {
      const idxA = priorityOrder.indexOf(a.slug);
      const idxB = priorityOrder.indexOf(b.slug);
      const rankA = idxA === -1 ? 999 : idxA;
      const rankB = idxB === -1 ? 999 : idxB;
      return rankA - rankB;
    });
    return nonRx.slice(0, 2);
  }, [cartItems]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoDraft.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === "WELLNESS10") {
      setAppliedPromo("WELLNESS10");
      setPromoError("");
      setPromoDraft("");
      setShowPromoInput(false);
    } else {
      setPromoError("Invalid code. Try WELLNESS10 for 10% off Daily Wellness.");
    }
  };

  const handleRxFile = (file: File | undefined) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    const extOk = /\.(jpe?g|png|pdf)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extOk) {
      showToast(
        "Unsupported file format",
        "Please select a JPG, PNG, or PDF prescription.",
        "error",
      );
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast("File too large", "Maximum file size is 10 MB.", "error");
      return;
    }
    attachRxFile("general", { fileName: file.name, fileSize: file.size });
  };

  const handleAddPair = async (prod: Product) => {
    if (addingPairSlug === prod.slug) return;
    setAddingPairSlug(prod.slug);
    const sf = getStorefrontProductBySlug(prod.slug);
    if (sf) {
      await addToCart(toRitualFormulation(sf), 1, "standard-30");
    }
    setAddingPairSlug(null);
  };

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
    const { ritual, quantity, variantId, available } = item;
    const prod = getCatalogProduct(item);
    const storefrontProd = getStorefrontProductBySlug(ritual.slug);
    const imageSrc =
      prod?.image || storefrontProd?.imageUrl || "/images/hero-showcase.jpg";
    const unitPrice = getUnitPriceRupees(item);
    const lineTotal = unitPrice * quantity;
    const lineMrp = prod?.mrp ? prod.mrp * quantity : null;

    const subtitleText = prod
      ? `${prod.flavourOrFormat} • ${prod.packSize}`
      : [storefrontProd?.flavour, storefrontProd?.format, storefrontProd?.packSize]
          .filter(Boolean)
          .join(" • ");

    return (
      <li key={variantId} className="py-3 first:pt-1 last:pb-1">
        <div className="flex gap-3.5">
          {/* Compact Soft Stone Thumbnail */}
          <Link
            href={`/wellness/${ritual.slug}`}
            onClick={() => setIsCartOpen(false)}
            className="w-16 h-16 rounded-md bg-[#EFECE4] p-1.5 shrink-0 flex items-center justify-center relative overflow-hidden"
          >
            <Image
              src={imageSrc}
              alt={prod?.name || ritual.title}
              fill
              sizes="64px"
              className="object-contain p-1"
            />
          </Link>

          {/* Right Side */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <Link
                href={`/wellness/${ritual.slug}`}
                onClick={() => setIsCartOpen(false)}
                className="text-sm font-semibold text-[#1C221F] hover:text-[#1F3A2E] transition-colors truncate"
              >
                {prod?.name || storefrontProd?.title || ritual.title}
              </Link>
              <div className="text-right shrink-0 flex items-baseline gap-1.5">
                {lineMrp && lineMrp > lineTotal && (
                  <span className="text-[11px] text-[#5C6460] line-through tabular-nums">
                    ₹{lineMrp.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="text-sm font-semibold text-[#1C221F] tabular-nums">
                  ₹{lineTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#5C6460]">
              {isRx && (
                <span className="bg-[#FEF3C7] text-[#92400E] px-1.5 py-0.5 rounded-sm text-[10px] font-medium">
                  Rx Required
                </span>
              )}
              {subtitleText && (
                <span className="truncate">{subtitleText}</span>
              )}
              {!available && (
                <span className="text-[#9E5A3C] font-medium">
                  • Unavailable
                </span>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <div className="inline-flex items-center border border-[#DCD8CC] rounded-md bg-white h-7 text-xs">
                <button
                  type="button"
                  onClick={() => updateCartQuantity(variantId, quantity - 1)}
                  className="w-7 h-full flex items-center justify-center hover:bg-[#EFECE4] text-[#1C221F] transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-7 h-full flex items-center justify-center font-medium text-[#1C221F] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateCartQuantity(variantId, quantity + 1)}
                  className="w-7 h-full flex items-center justify-center hover:bg-[#EFECE4] text-[#1C221F] transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => removeFromCart(variantId)}
                className="text-[11px] text-[#5C6460] hover:text-[#1C221F] underline underline-offset-2 transition-colors cursor-pointer"
                aria-label={`Remove ${prod?.name || ritual.title} from cart`}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      </li>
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
            className="fixed inset-0 bg-[#1C221F]/45 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
            aria-hidden="true"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
            <motion.div
              ref={drawerRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="w-screen max-w-[440px] h-dvh flex flex-col bg-[#F7F5EE] shadow-2xl border-l border-[#DCD8CC]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cart-heading"
            >
              {/* 1. Slim Sticky Header & Delivery Bar */}
              <div className="shrink-0">
                <div className="px-5 py-4 border-b border-[#DCD8CC] flex items-center justify-between">
                  <h2
                    id="cart-heading"
                    className="font-serif text-xl text-[#1C221F] font-normal"
                  >
                    Your Cart{" "}
                    <span className="font-sans text-xs text-[#5C6460] font-normal ml-1">
                      ({cartCount})
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 text-[#5C6460] hover:text-[#1C221F] transition-colors rounded-md cursor-pointer"
                    aria-label="Close cart"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {cartItems.length > 0 && (
                  <div className="px-5 py-2.5 bg-[#EFECE4] border-b border-[#DCD8CC] space-y-1.5">
                    <p className="text-xs text-[#1C221F]">
                      {subtotal >= FREE_DELIVERY_THRESHOLD
                        ? "You've unlocked complimentary delivery."
                        : `Add ₹${amountRemainingForFreeDelivery.toLocaleString("en-IN")} more for complimentary delivery.`}
                    </p>
                    <div className="w-full h-[2px] bg-[#DCD8CC] overflow-hidden">
                      <div
                        className="h-full bg-[#1F3A2E] transition-all duration-300"
                        style={{ width: `${deliveryProgressPct}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Expanded Scrollable Body */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-12 h-12 rounded-md bg-[#EFECE4] border border-[#DCD8CC] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-5 h-5 text-[#5C6460] stroke-[1.5]" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#1C221F] font-normal">
                      Your cart is empty.
                    </h3>
                    <p className="text-sm text-[#5C6460] mt-2 max-w-[260px] leading-relaxed">
                      Explore our daily multivitamin gummies, family proteins,
                      or pharmacy care.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <Link
                        href="/daily-wellness"
                        onClick={() => setIsCartOpen(false)}
                        className="rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-4 py-2.5 text-xs font-medium transition-colors"
                      >
                        Shop Daily Wellness
                      </Link>
                      <Link
                        href="/medicines"
                        onClick={() => setIsCartOpen(false)}
                        className="rounded-md border border-[#1C221F] text-[#1C221F] hover:bg-[#EFECE4] px-4 py-2.5 text-xs font-medium transition-colors"
                      >
                        Browse Medicines
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* Daily Wellness Group */}
                    {wellnessItems.length > 0 && (
                      <div>
                        <h3 className="text-[11px] font-semibold tracking-wider uppercase text-[#5C6460] mb-2">
                          DAILY WELLNESS ({wellnessCount})
                        </h3>
                        <ul className="divide-y divide-[#DCD8CC]">
                          {wellnessItems.map((item) =>
                            renderCartItem(item, false),
                          )}
                        </ul>
                      </div>
                    )}

                    {/* Prescription Medicines Group */}
                    {rxItems.length > 0 && (
                      <div className={wellnessItems.length > 0 ? "mt-5" : ""}>
                        <h3 className="text-[11px] font-semibold tracking-wider uppercase text-[#92400E] mb-2">
                          PRESCRIPTION MEDICINES ({rxCount})
                        </h3>
                        <ul className="divide-y divide-[#DCD8CC]">
                          {rxItems.map((item) => renderCartItem(item, true))}
                        </ul>

                        {/* Compact Rx Prescription Upload Block */}
                        <div className="mt-4 bg-[#EFECE4] border border-[#DCD8CC] rounded-md p-3 flex items-center justify-between gap-3">
                          <input
                            ref={rxInputRef}
                            type="file"
                            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                            className="hidden"
                            onChange={(e) => handleRxFile(e.target.files?.[0])}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#1C221F]">
                              Doctor&apos;s Prescription (Required)
                            </p>
                            <p className="text-[11px] text-[#5C6460] mt-0.5 truncate">
                              {attachedRx
                                ? attachedRx.fileName
                                : "Attach JPG, PNG, or PDF"}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => rxInputRef.current?.click()}
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-[#1F3A2E] bg-white hover:bg-[#1F3A2E] text-[#1F3A2E] hover:text-[#F7F5EE] px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                          >
                            {!attachedRx && <Upload className="w-3 h-3" />}
                            <span>{attachedRx ? "Change" : "Upload"}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Adaptive "Frequently Paired With" Upsells (1–2 items only) */}
                    {pairedSuggestions.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#DCD8CC]">
                        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6460] mb-2.5">
                          Frequently Paired With
                        </h3>
                        <div className="space-y-2">
                          {pairedSuggestions.map((prod) => (
                            <div
                              key={prod.id}
                              className="bg-[#EFECE4]/80 border border-[#DCD8CC] rounded-md p-2.5 flex items-center justify-between gap-3"
                            >
                              <Link
                                href={`/wellness/${prod.slug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="flex items-center gap-2.5 min-w-0"
                              >
                                <div className="relative w-11 h-11 rounded bg-white p-1 shrink-0 overflow-hidden">
                                  <Image
                                    src={prod.image}
                                    alt={prod.name}
                                    fill
                                    sizes="44px"
                                    className="object-contain p-0.5"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-medium text-[#1C221F] line-clamp-1">
                                    {prod.name}
                                  </p>
                                  <p className="text-xs text-[#5C6460]">
                                    ₹{prod.price.toLocaleString("en-IN")}
                                  </p>
                                </div>
                              </Link>

                              <button
                                type="button"
                                onClick={() => handleAddPair(prod)}
                                disabled={addingPairSlug === prod.slug}
                                className="shrink-0 rounded-md border border-[#1F3A2E] text-[#1F3A2E] hover:bg-[#1F3A2E] hover:text-white px-2.5 py-1 text-xs font-medium transition cursor-pointer disabled:opacity-60"
                              >
                                {addingPairSlug === prod.slug ? "..." : "+ Add"}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Promo Code Inside Scrollable Body */}
                    <div className="mt-4 pt-3 border-t border-[#DCD8CC]">
                      {appliedPromo ? (
                        <div className="flex items-center justify-between bg-[#EFECE4] border border-[#DCD8CC] rounded-md px-3 py-2 text-xs">
                          <span className="font-medium text-[#1F3A2E]">
                            Promo applied:{" "}
                            <strong className="font-semibold">
                              {appliedPromo}
                            </strong>{" "}
                            (10% off wellness)
                          </span>
                          <button
                            type="button"
                            onClick={() => setAppliedPromo(null)}
                            className="text-[#5C6460] hover:text-[#1C221F] underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              setShowPromoInput((prev) => !prev);
                              setPromoError("");
                            }}
                            className="text-xs font-medium text-[#1F3A2E] underline cursor-pointer"
                          >
                            Have a promo code?
                          </button>

                          {showPromoInput && (
                            <div className="mt-2.5 space-y-1.5">
                              <form
                                onSubmit={handleApplyPromo}
                                className="flex gap-2"
                              >
                                <input
                                  type="text"
                                  value={promoDraft}
                                  onChange={(e) => {
                                    setPromoDraft(e.target.value);
                                    if (promoError) setPromoError("");
                                  }}
                                  placeholder="Enter code (e.g. WELLNESS10)"
                                  aria-label="Promo code"
                                  className="rounded-md border border-[#DCD8CC] bg-white px-3 py-2 text-xs text-[#1C221F] flex-1 focus:outline-none focus:border-[#1F3A2E]"
                                />
                                <button
                                  type="submit"
                                  className="rounded-md bg-[#EFECE4] border border-[#DCD8CC] hover:border-[#1F3A2E] px-4 py-2 text-xs font-medium text-[#1C221F] transition-colors cursor-pointer"
                                >
                                  Apply
                                </button>
                              </form>
                              {promoError && (
                                <p className="text-[11px] text-[#9E5A3C]">
                                  {promoError}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Compact Sticky Checkout Footer */}
              <div className="shrink-0 border-t border-[#DCD8CC] bg-[#F7F5EE] px-5 py-4">
                {cartItems.length > 0 && (
                  <>
                    <div className="space-y-1 text-xs text-[#5C6460] mb-3">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="text-[#1C221F] tabular-nums">
                          ₹{subtotal.toFixed(2)}
                        </span>
                      </div>

                      {discount > 0 && (
                        <div className="flex justify-between text-[#1F3A2E]">
                          <span>Promo Discount ({appliedPromo})</span>
                          <span className="tabular-nums">
                            -₹{discount.toFixed(2)}
                          </span>
                        </div>
                      )}

                      <div className="flex justify-between">
                        <span>Delivery</span>
                        <span className="text-[#1C221F] tabular-nums">
                          {deliveryFee === 0
                            ? "Free"
                            : `₹${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>

                      <div className="pt-1.5 border-t border-[#DCD8CC] flex justify-between text-base font-semibold text-[#1C221F]">
                        <span>Estimated Total</span>
                        <span className="tabular-nums">
                          ₹{finalTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={buying}
                      onClick={proceed}
                      className="w-full rounded-md bg-[#1F3A2E] text-[#F7F5EE] py-3 text-sm font-medium hover:bg-[#152920] transition cursor-pointer disabled:opacity-60"
                    >
                      {buying ? "Please wait..." : "Proceed to Checkout →"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="w-full mt-2 text-center text-xs text-[#5C6460] hover:text-[#1C221F] transition-colors cursor-pointer block"
                    >
                      Continue Shopping
                    </button>
                  </>
                )}

                <p
                  className={`${
                    cartItems.length > 0 ? "mt-2.5" : ""
                  } text-[10px] text-[#5C6460] leading-snug`}
                >
                  Supplements do not diagnose, treat, cure, or prevent disease.
                  Rx items require a valid prescription.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
