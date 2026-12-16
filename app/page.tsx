"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { PRODUCTS, type ProductItem } from "@/lib/products";
import { useStore } from "@/context/store-context";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const MARQUEE_PHRASES = [
  "100% Plant-Based Fruit Pectin",
  "FSSAI & GMP Certified",
  "Zero Synthetic Dyes",
  "Clinically Sensible Dosages",
  "Batch Lab-Tested for Purity",
  "Made for Growing Families",
];

type RoutineTabKey = "morning" | "afternoon" | "evening";

interface RoutineTabSpec {
  key: RoutineTabKey;
  step: string;
  label: string;
  title: string;
  headline: string;
  description: string;
  slugs: string[];
}

const ROUTINE_TABS: RoutineTabSpec[] = [
  {
    key: "morning",
    step: "01 / Morning",
    label: "Immunity & Family Foundation",
    title: "Immunity & Family Foundation",
    headline: "Start the morning with steady micronutrients and clean protein.",
    description:
      "Fat-soluble vitamins like D3 and A absorb best alongside breakfast. Pairing a morning multivitamin chew with clean family protein builds a steady nutritional baseline before school or work begins.",
    slugs: [
      "kids-multivitamin-gummies",
      "kids-protein-powder",
      "moms-dha-protein-powder",
    ],
  },
  {
    key: "afternoon",
    step: "02 / Afternoon",
    label: "Screen Protection & Sustained Focus",
    title: "Screen Protection & Sustained Focus",
    headline: "Protect tired eyes and sustain afternoon mental clarity.",
    description:
      "Hours of laptop and classroom screen exposure strain macular pigments while midday schedules deplete B-vitamins. Targeted carotenoids and daily multivitamins keep energy steady without caffeine crashes.",
    slugs: [
      "eye-care-gummies",
      "woman-multivitamin-gummies",
      "man-multivitamin-gummies",
    ],
  },
  {
    key: "evening",
    step: "03 / Evening & Next-Day",
    label: "Stamina & Liver Recovery",
    title: "Stamina & Liver Recovery",
    headline: "Restore physical vitality and support overnight liver recovery.",
    description:
      "Evening metabolism relies on hepatic detox pathways and mitochondrial recovery. Purified Himalayan shilajit paired with milk thistle, DHM, and NAC helps you wake up refreshed and clear-headed.",
    slugs: [
      "shilajit-gummies",
      "liver-detox-tablet",
      "after-alcohol-tablet",
    ],
  },
];

const EDITORIAL_NOTES = [
  {
    category: "Formulation",
    title: "Why Fruit Pectin Beats Gelatin in Daily Gummies",
    excerpt:
      "How plant-based pectin holds heat better, digests gently, and keeps supplements 100% vegetarian.",
    href: "/wellness/kids-multivitamin-gummies",
  },
  {
    category: "Family Health",
    title: "Closing the Micronutrient Gap in School-Age Kids",
    excerpt:
      "A practical look at Vitamins D3, C, and Zinc for growing immunity and focus.",
    href: "/wellness/kids-protein-powder",
  },
  {
    category: "Maternal Nutrition",
    title: "Understanding DHA During Pregnancy & Postpartum",
    excerpt:
      "Why pairing clean protein with plant-sourced DHA supports both mother and baby.",
    href: "/wellness/moms-dha-protein-powder",
  },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const { addToCart } = useStore();
  const [activeRoutine, setActiveRoutine] = useState<RoutineTabKey>("morning");
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const wellnessProducts = PRODUCTS.filter((p) => p.category === "wellness");
  const gummyProducts = wellnessProducts.filter(
    (p) => p.subCategory === "gummies",
  );
  const proteinAndRecoveryProducts = wellnessProducts.filter(
    (p) => p.subCategory !== "gummies",
  );

  const currentRoutine =
    ROUTINE_TABS.find((t) => t.key === activeRoutine) || ROUTINE_TABS[0];
  const routineProducts = currentRoutine.slugs
    .map((slug) => wellnessProducts.find((p) => p.slug === slug))
    .filter((p): p is ProductItem => Boolean(p));

  const handleAddToCart = async (slug: string) => {
    if (addingSlug === slug) return;
    setAddingSlug(slug);
    const catalogProd = getStorefrontProductBySlug(slug);
    if (catalogProd) {
      const ok = await addToCart(toRitualFormulation(catalogProd), 1, "standard-30");
      if (ok) {
        setAddedSlug(slug);
        setTimeout(() => setAddedSlug(null), 1800);
      }
    }
    setAddingSlug(null);
  };

  const renderProductCard = (
    product: ProductItem,
    extraClassName = "",
    compact = false,
  ) => {
    const isAdding = addingSlug === product.slug;
    const isAdded = addedSlug === product.slug;

    return (
      <article key={product.id} className={`group flex flex-col ${extraClassName}`}>
        <Link
          href={`/wellness/${product.slug}`}
          className={`group/image relative bg-[#EFECE4] rounded-lg overflow-hidden p-6 flex items-center justify-center ${
            compact ? "aspect-[4/3]" : "aspect-square"
          }`}
        >
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain p-5 transition-all duration-500 ease-out group-hover/image:scale-105 ${
              product.hoverImageUrl ? "group-hover/image:opacity-0" : ""
            }`}
          />
          {product.hoverImageUrl && (
            <Image
              src={product.hoverImageUrl}
              alt={`${product.title} alternate view`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-contain p-5 opacity-0 scale-100 transition-all duration-500 ease-out group-hover/image:opacity-100 group-hover/image:scale-105"
            />
          )}
        </Link>

        <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-[#5C6460]">{product.metaLine}</p>
            <Link href={`/wellness/${product.slug}`} className="block">
              <h3 className="font-sans text-base font-medium text-[#1C221F] group-hover:text-[#1F3A2E] transition-colors">
                {product.title}
              </h3>
            </Link>
            <p className="text-sm text-[#5C6460] leading-snug">
              {product.benefit}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-medium text-[#1C221F] tabular-nums">
                {formatInr(product.price)}
              </span>
              {product.mrp && (
                <span className="text-sm text-[#5C6460] line-through tabular-nums">
                  {formatInr(product.mrp)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleAddToCart(product.slug)}
              disabled={isAdding}
              className={`rounded-md w-full py-2.5 text-xs font-medium tracking-wide uppercase transition-colors duration-300 cursor-pointer disabled:opacity-60 ${
                isAdded
                  ? "bg-[#1F3A2E] text-[#F7F5EE] border border-[#1F3A2E]"
                  : "border border-[#1F3A2E] text-[#1F3A2E] hover:bg-[#1F3A2E] hover:text-[#F7F5EE]"
              }`}
            >
              {isAdding
                ? "Adding..."
                : isAdded
                  ? "Added to Cart"
                  : "Add to Cart"}
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F]">
      {/* ═══════════════════════════════════════════════════════════
          2. ASYMMETRIC EDITORIAL HERO (STAGGERED ENTRANCE)
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.05 }}
            className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-tight text-[#1C221F] font-normal"
          >
            Everyday health,{" "}
            <span className="italic font-normal text-[#1F3A2E]">
              made simple
            </span>{" "}
            for your family.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.16 }}
            className="text-base text-[#5C6460] leading-relaxed mt-6 max-w-md"
          >
            Thoughtfully formulated multivitamin gummies, family protein
            powders, and targeted recovery essentials—crafted for clean daily
            habits.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: LUXURY_EASE, delay: 0.28 }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <Link
              href="/shop"
              className="rounded-md bg-[#1F3A2E] text-[#F7F5EE] px-7 py-3.5 text-sm font-medium hover:bg-[#152920] transition-colors"
            >
              Shop Daily Wellness
            </Link>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("routine")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="rounded-md border border-[#1C221F] text-[#1C221F] px-7 py-3.5 text-sm font-medium hover:bg-[#EFECE4] transition-colors cursor-pointer"
            >
              Explore Daily Routine
            </button>
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE, delay: 0.1 }}
            className="relative rounded-lg overflow-hidden bg-[#EFECE4] aspect-[16/11]"
          >
            <Image
              src="/images/banners/hero-family-showcase.jpg"
              alt="Kids Multivitamin Gummies, Women's Multivitamin Gummies, Shilajit Gummies, and Mom's DHA Protein Powder on warm stone"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. SEAMLESS EDITORIAL MARQUEE TICKER
         ═══════════════════════════════════════════════════════════ */}
      <div className="marquee-wrapper border-y border-[#DCD8CC] bg-[#F3F0E6] py-4 overflow-hidden select-none">
        <div className="animate-marquee items-center text-sm text-[#1C221F]">
          {[0, 1].map((dupIdx) => (
            <div key={dupIdx} className="flex items-center shrink-0">
              {MARQUEE_PHRASES.map((phrase) => (
                <span
                  key={`${dupIdx}-${phrase}`}
                  className="inline-flex items-center whitespace-nowrap"
                >
                  <span className="font-serif italic text-base px-6 text-[#1F3A2E]">
                    {phrase}
                  </span>
                  <span className="text-[#5C6460]/60">—</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          4. SECTION 1: "DAILY VITAMIN & VITALITY GUMMIES" (ALL 5)
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        id="daily-gummies"
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="max-w-7xl mx-auto px-6 py-20 lg:py-24 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] font-normal">
              Daily Gummies
            </h2>
            <p className="text-sm text-[#5C6460] mt-2">
              Plant-based pectin gummies crafted without gelatin or artificial
              colours.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 hover:opacity-80 transition self-start sm:self-auto"
          >
            View full catalog →
          </Link>
        </div>

        {/* 5-Card Responsive Layout: 3 on top row, 2 balanced editorial cards on bottom row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12">
          {gummyProducts.map((prod, idx) =>
            renderProductCard(
              prod,
              idx < 3 ? "lg:col-span-2" : "lg:col-span-3",
            ),
          )}
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          5. FULL-BLEED EDITORIAL SPOTLIGHT BANNER #1 (KIDS GUMMIES)
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="w-full grid lg:grid-cols-2 bg-[#1F3A2E] text-[#F7F5EE]"
      >
        <div className="px-8 py-16 lg:px-20 lg:py-24 flex flex-col justify-center">
          <h2 className="font-serif text-3xl lg:text-5xl leading-tight font-normal">
            A gummy they&apos;ll{" "}
            <span className="italic font-normal">actually</span> ask for.
          </h2>
          <p className="text-base text-[#D4DFD9] mt-4 max-w-md leading-relaxed">
            Kids Multivitamin Gummies combine ten essential vitamins and minerals
            in a plant-based strawberry pectin chew—zero gelatin, zero synthetic
            dyes.
          </p>

          <div className="mt-8 max-w-md divide-y divide-white/15 border-y border-white/15 text-sm text-[#E5EDE8]">
            <div className="py-3">
              01 &nbsp;—&nbsp; Vitamins A, C, D3, E &amp; B-Complex for ages 4+
            </div>
            <div className="py-3">
              02 &nbsp;—&nbsp; 100% vegetarian fruit pectin base
            </div>
            <div className="py-3">
              03 &nbsp;—&nbsp; Naturally flavoured with real strawberry
            </div>
          </div>

          <Link
            href="/wellness/kids-multivitamin-gummies"
            className="mt-8 w-fit rounded-md bg-[#F7F5EE] text-[#1F3A2E] px-7 py-3.5 text-sm font-medium hover:bg-white transition-colors"
          >
            Shop Kids Gummies — ₹699
          </Link>
        </div>

        <motion.div
          initial={prefersReduced ? false : { scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative min-h-[440px] lg:min-h-[580px] overflow-hidden bg-[#EFECE4]"
        >
          <Image
            src="/images/banners/kids-gummies-spotlight.jpg"
            alt="Kids Multivitamin Gummies jar surrounded by fresh strawberries and pectin chews"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          6. INTERACTIVE "MORNING TO NIGHT" DAILY WELLNESS ROUTINE
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        id="routine"
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="w-full bg-[#EFECE4] border-y border-[#DCD8CC] py-20 lg:py-28 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] font-normal">
            Built around{" "}
            <span className="italic font-normal text-[#1F3A2E]">
              real daily rhythms.
            </span>
          </h2>

          {/* 3 Interactive Time-of-Day Tabs */}
          <div
            role="tablist"
            aria-label="Daily wellness routine phases"
            className="grid md:grid-cols-3 border-b border-[#DCD8CC] mt-10"
          >
            {ROUTINE_TABS.map((tab) => {
              const isActive = activeRoutine === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveRoutine(tab.key)}
                  className="relative text-left py-5 pr-6 cursor-pointer group focus:outline-hidden"
                >
                  <div className="text-xs tracking-wider uppercase text-[#5C6460]">
                    {tab.step}
                  </div>
                  <div
                    className={`font-serif text-xl mt-1 transition-colors ${
                      isActive
                        ? "text-[#1F3A2E]"
                        : "text-[#1C221F]/75 group-hover:text-[#1C221F]"
                    }`}
                  >
                    {tab.label}
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="routineTabIndicator"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-6 h-[2px] bg-[#1F3A2E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Content Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoutine.key}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="pt-10 grid lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-4">
                <h3 className="font-serif text-2xl lg:text-3xl text-[#1C221F] leading-snug font-normal">
                  {currentRoutine.headline}
                </h3>
                <p className="text-sm text-[#5C6460] leading-relaxed">
                  {currentRoutine.description}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {routineProducts.map((prod) =>
                  renderProductCard(prod, "", true),
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          7. SECTION 2: "PROTEIN & TARGETED RECOVERY" (ALL 4 REMAINING)
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        id="protein-recovery"
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="max-w-7xl mx-auto px-6 py-20 lg:py-24 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] font-normal">
              Protein &amp; Targeted Recovery
            </h2>
            <p className="text-sm text-[#5C6460] mt-2">
              Clean daily nourishment for growing kids, expecting mothers, and
              liver health.
            </p>
          </div>
          <Link
            href="/daily-wellness"
            className="text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 hover:opacity-80 transition self-start sm:self-auto"
          >
            Browse all daily wellness →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
          {proteinAndRecoveryProducts.map((prod) => renderProductCard(prod))}
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          8. FULL-BLEED EDITORIAL SPOTLIGHT BANNER #2 (SHILAJIT)
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="w-full grid lg:grid-cols-2 bg-[#9E5A3C] text-[#F7F5EE]"
      >
        <div className="px-8 py-16 lg:px-20 lg:py-24 flex flex-col justify-center">
          <h2 className="font-serif text-3xl lg:text-5xl leading-tight font-normal">
            Pure Himalayan Shilajit,{" "}
            <span className="italic font-normal">without</span> the bitter
            resin.
          </h2>
          <p className="text-base text-[#F5E1D8] mt-4 max-w-md leading-relaxed">
            Formulated for natural daily stamina, strength, and post-work
            recovery in a tangy imli (tamarind) chew.
          </p>
          <Link
            href="/wellness/shilajit-gummies"
            className="mt-8 w-fit rounded-md bg-[#F7F5EE] text-[#1C221F] px-7 py-3.5 text-sm font-medium hover:bg-white transition-colors"
          >
            Shop Shilajit Gummies — ₹899
          </Link>
        </div>

        <motion.div
          initial={prefersReduced ? false : { scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="relative min-h-[440px] lg:min-h-[560px] overflow-hidden bg-[#E6DFD3]"
        >
          <Image
            src="/images/banners/shilajit-vitality-spotlight.jpg"
            alt="Shilajit Gummies jar on warm stone alongside natural tamarind pods"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          9. FORMULATED WITH CLINICAL RESTRAINT & TRANSPARENCY
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        id="our-standards"
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center scroll-mt-24"
      >
        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-[#EFECE4]">
            <Image
              src="/images/banners/hero-family-showcase.jpg"
              alt="Supplement jars and protein canisters arranged on warm stone"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] leading-tight font-normal">
            Formulated with restraint and{" "}
            <span className="italic font-normal text-[#1F3A2E]">
              complete transparency.
            </span>
          </h2>
          <p className="text-sm text-[#5C6460] mt-4 leading-relaxed">
            Every gummy, protein blend, and tablet is crafted with bioavailable
            ingredients, honest dosages, and clean-label standards.
          </p>

          <div className="mt-6 divide-y divide-[#DCD8CC] border-y border-[#DCD8CC]">
            <div className="py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                100% Vegetarian
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Plant-based fruit pectin and clean-label formulations.
              </p>
            </div>
            <div className="py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                FSSAI &amp; GMP Certified
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Produced in certified facilities under strict quality norms.
              </p>
            </div>
            <div className="py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                Zero Artificial Dyes
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Coloured and flavoured using real fruit and botanical extracts.
              </p>
            </div>
            <div className="py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                Batch Lab-Tested
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Verified for purity, potency, and heavy-metal safety.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════════════════
          10. EDITORIAL JOURNAL ("NOTES ON DAILY NUTRITION")
         ═══════════════════════════════════════════════════════════ */}
      <motion.section
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: LUXURY_EASE }}
        className="max-w-7xl mx-auto px-6 pb-24 border-t border-[#DCD8CC] pt-16"
      >
        <h2 className="font-serif text-3xl text-[#1C221F] font-normal mb-10">
          Notes on Daily Nutrition
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_NOTES.map((note) => (
            <Link
              key={note.title}
              href={note.href}
              className="group block border-t border-[#DCD8CC] pt-5 space-y-2.5"
            >
              <span className="text-xs uppercase tracking-wider text-[#5C6460]">
                {note.category}
              </span>
              <h3 className="font-serif text-xl text-[#1C221F] group-hover:text-[#1F3A2E] transition-colors leading-snug">
                {note.title}
              </h3>
              <p className="text-sm text-[#5C6460] leading-relaxed">
                {note.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
