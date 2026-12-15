"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/context/store-context";
import {
  getStorefrontProductBySlug,
  toRitualFormulation,
} from "@/lib/storefront-catalog";

interface SignatureProduct {
  slug: string;
  title: string;
  meta: string;
  benefit: string;
  price: number;
  mrp?: number;
  imageUrl: string;
}

const SIGNATURE_FORMULATIONS: SignatureProduct[] = [
  {
    slug: "kids-multivitamin-gummies",
    title: "Kids Multivitamin Gummies",
    meta: "Strawberry • 30 Gummies",
    benefit: "Daily immunity and healthy growth.",
    price: 699,
    mrp: 899,
    imageUrl: "/images/products/kids-multivitamin-gummies/front.webp",
  },
  {
    slug: "woman-multivitamin-gummies",
    title: "Women's Multivitamin Gummies",
    meta: "Orange • 30 Gummies",
    benefit: "Everyday energy, skin, hair, and bone health.",
    price: 799,
    mrp: 949,
    imageUrl: "/images/products/woman-multivitamin-gummies/front.webp",
  },
  {
    slug: "shilajit-gummies",
    title: "Shilajit Gummies",
    meta: "Imli Flavour • 30 Gummies",
    benefit: "Pure Himalayan shilajit for natural stamina.",
    price: 899,
    mrp: 1099,
    imageUrl: "/images/products/shilajit-gummies/front.webp",
  },
  {
    slug: "moms-dha-protein-powder",
    title: "Mom's DHA Protein Powder",
    meta: "Vanilla • 400g",
    benefit: "Prenatal and postnatal nutrition with DHA.",
    price: 1299,
    imageUrl: "/8.3.jpeg",
  },
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function HomePage() {
  const { addToCart, setIsRxUploadModalOpen, rxUploads } = useStore();
  const [addingSlug, setAddingSlug] = useState<string | null>(null);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const attachedRx = rxUploads["general"];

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

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F]">
      {/* ═══════════════════════════════════════════════════════════
          2. ASYMMETRIC EDITORIAL HERO
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-tight text-[#1C221F] font-normal">
            Everyday health,{" "}
            <span className="italic font-normal text-[#1F3A2E]">
              made simple
            </span>{" "}
            for your family.
          </h1>
          <p className="text-base text-[#5C6460] leading-relaxed mt-6 max-w-md">
            Thoughtfully formulated daily gummies and family nutrition, alongside
            licensed prescription medicines—delivered with care.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link
              href="/shop"
              className="rounded-md bg-[#1F3A2E] text-[#F7F5EE] px-7 py-3.5 text-sm font-medium hover:bg-[#152920] transition"
            >
              Explore Wellness
            </Link>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("prescription-concierge")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="rounded-md border border-[#1C221F] text-[#1C221F] px-7 py-3.5 text-sm font-medium hover:bg-[#EFECE4] transition cursor-pointer"
            >
              Order Medicines (Rx)
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-lg overflow-hidden bg-[#EFECE4] aspect-[16/11]">
            <Image
              src="/images/banners/hero-family-showcase.jpg"
              alt="Kids Multivitamin Gummies, Women's Multivitamin Gummies, Shilajit Gummies, and Mom's DHA Protein Powder on warm travertine stone"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. ARCHITECTURAL "TWO PILLARS OF CARE" SPLIT SECTION
         ═══════════════════════════════════════════════════════════ */}
      <section className="border-y border-[#DCD8CC] bg-[#F3F0E6]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DCD8CC]">
          <div className="p-8 lg:p-14">
            <h2 className="font-serif text-2xl lg:text-3xl text-[#1C221F] font-normal">
              Daily Nutrition &amp; Supplements
            </h2>
            <p className="text-sm text-[#5C6460] mt-3 max-w-md leading-relaxed">
              Plant-based multivitamin gummies, family protein powders, and
              targeted liver recovery formulas—ready to order without a
              prescription.
            </p>
            <Link
              href="/daily-wellness"
              className="inline-block mt-6 text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 hover:opacity-80 transition"
            >
              Browse Daily Wellness →
            </Link>
          </div>

          <div className="p-8 lg:p-14">
            <h2 className="font-serif text-2xl lg:text-3xl text-[#1C221F] font-normal">
              Licensed Pharmacy &amp; Prescriptions
            </h2>
            <p className="text-sm text-[#5C6460] mt-3 max-w-md leading-relaxed">
              Genuine doctor-prescribed medicines for acidity, pain relief, and
              infections—verified by our licensed pharmacist prior to dispatch.
            </p>
            <button
              type="button"
              onClick={() => setIsRxUploadModalOpen(true)}
              className="inline-block mt-6 text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 hover:opacity-80 transition cursor-pointer"
            >
              Upload Prescription →
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          4. CURATED "SIGNATURE FORMULATIONS" (ONLY 4 PRODUCTS)
         ═══════════════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] font-normal">
              Signature Formulations
            </h2>
            <p className="text-sm text-[#5C6460] mt-2">
              Four everyday essentials trusted by families.
            </p>
          </div>

          <Link
            href="/shop"
            className="text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 hover:opacity-80 transition self-start sm:self-auto"
          >
            View all 15 products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">
          {SIGNATURE_FORMULATIONS.map((item) => {
            const isAdding = addingSlug === item.slug;
            const isAdded = addedSlug === item.slug;

            return (
              <article key={item.slug} className="group flex flex-col">
                <Link
                  href={`/wellness/${item.slug}`}
                  className="relative bg-[#EFECE4] rounded-lg aspect-[4/5] p-6 overflow-hidden flex items-center justify-center"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                <div className="pt-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-[#5C6460]">{item.meta}</p>
                    <Link href={`/wellness/${item.slug}`} className="block">
                      <h3 className="font-sans text-base font-medium text-[#1C221F] group-hover:text-[#1F3A2E] transition">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-[#5C6460] leading-snug">
                      {item.benefit}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-medium text-[#1C221F] tabular-nums">
                        {formatInr(item.price)}
                      </span>
                      {item.mrp && (
                        <span className="text-sm text-[#5C6460] line-through tabular-nums">
                          {formatInr(item.mrp)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(item.slug)}
                      disabled={isAdding}
                      className="rounded-md w-full py-2.5 text-xs font-medium tracking-wide uppercase border border-[#1F3A2E] text-[#1F3A2E] hover:bg-[#1F3A2E] hover:text-[#F7F5EE] transition cursor-pointer disabled:opacity-60"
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
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          5. FULL-BLEED EDITORIAL FEATURE BANNER (KIDS GUMMIES)
         ═══════════════════════════════════════════════════════════ */}
      <section className="w-full grid lg:grid-cols-2 bg-[#1F3A2E] text-[#F7F5EE]">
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
            className="mt-8 w-fit rounded-md bg-[#F7F5EE] text-[#1F3A2E] px-7 py-3.5 text-sm font-medium hover:bg-white transition"
          >
            Shop Kids Gummies — ₹699
          </Link>
        </div>

        <div className="relative min-h-[420px] lg:min-h-[560px] bg-[#EFECE4]">
          <Image
            src="/images/banners/kids-gummies-spotlight.jpg"
            alt="Kids Multivitamin Gummies jar surrounded by fresh strawberries"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          6. ASYMMETRIC BRAND PHILOSOPHY & FORMULATION STANDARDS
         ═══════════════════════════════════════════════════════════ */}
      <section
        id="our-standards"
        className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center scroll-mt-20"
      >
        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden aspect-[4/3] bg-[#EFECE4]">
            <Image
              src="/images/hero-showcase.jpg"
              alt="Clean glass jars, botanical ingredients, and supplement canisters on warm stone"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] leading-tight font-normal">
            Formulated with clinical restraint and{" "}
            <span className="italic font-normal text-[#1F3A2E]">
              complete transparency.
            </span>
          </h2>
          <p className="text-sm text-[#5C6460] mt-4 leading-relaxed">
            Every supplement and medicine we offer is selected for bioavailable
            ingredients, honest dosages, and strict regulatory compliance.
          </p>

          <div className="mt-8 border-b border-[#DCD8CC]">
            <div className="border-t border-[#DCD8CC] py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                100% Vegetarian
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Plant-based pectin and clean-label formulations.
              </p>
            </div>
            <div className="border-t border-[#DCD8CC] py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                FSSAI &amp; GMP Certified
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Produced in certified facilities under strict quality controls.
              </p>
            </div>
            <div className="border-t border-[#DCD8CC] py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                Pharmacist Verified
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Every prescription order reviewed before dispatch.
              </p>
            </div>
            <div className="border-t border-[#DCD8CC] py-4">
              <div className="text-sm font-medium text-[#1C221F]">
                Batch Lab-Tested
              </div>
              <p className="text-sm text-[#5C6460] mt-0.5">
                Verified for purity, potency, and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          7. ELEVATED "PRESCRIPTION CONCIERGE" SECTION
         ═══════════════════════════════════════════════════════════ */}
      <section
        id="prescription-concierge"
        className="bg-[#EFECE4] border-y border-[#DCD8CC] py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#DCD8CC]">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl lg:text-4xl text-[#1C221F] font-normal">
                Ordering with a doctor&apos;s prescription?
              </h2>
              <p className="text-base text-[#5C6460] mt-3 max-w-xl leading-relaxed">
                From acidity and pain relief to prescribed antibiotics, share
                your prescription securely and our licensed pharmacy team will
                prepare your order.
              </p>
              {attachedRx && (
                <p className="text-sm text-[#1F3A2E] font-medium mt-3">
                  Attached prescription: {attachedRx.fileName} (
                  {(attachedRx.fileSize / 1024).toFixed(1)} KB)
                </p>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <button
                type="button"
                onClick={() => setIsRxUploadModalOpen(true)}
                className="rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-6 py-3.5 text-sm font-medium transition cursor-pointer"
              >
                Upload Prescription (JPG, PNG, PDF)
              </button>
              <Link
                href="/shop#prescription-medicines"
                className="rounded-md border border-[#1C221F] text-[#1C221F] hover:bg-[#F7F5EE] px-6 py-3.5 text-sm font-medium transition"
              >
                View Pharmacy Catalog
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-10">
            <div>
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                Step 01
              </div>
              <h3 className="font-sans text-base font-medium text-[#1C221F] mt-2">
                Upload Your Rx
              </h3>
              <p className="text-sm text-[#5C6460] mt-1.5 leading-relaxed">
                Share a clear photo or PDF of your valid doctor&apos;s
                prescription.
              </p>
            </div>

            <div>
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                Step 02
              </div>
              <h3 className="font-sans text-base font-medium text-[#1C221F] mt-2">
                Pharmacist Verification
              </h3>
              <p className="text-sm text-[#5C6460] mt-1.5 leading-relaxed">
                Our licensed pharmacist verifies dosage, salt composition, and
                validity.
              </p>
            </div>

            <div>
              <div className="text-xs tracking-widest uppercase text-[#5C6460]">
                Step 03
              </div>
              <h3 className="font-sans text-base font-medium text-[#1C221F] mt-2">
                Sealed Doorstep Delivery
              </h3>
              <p className="text-sm text-[#5C6460] mt-1.5 leading-relaxed">
                Temperature-safe, tamper-evident packaging delivered to your
                home.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
