"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { CatalogProduct } from "@/data/products";
import { COLLECTIONS_DATA, type CollectionMeta } from "@/data/collections";
import { CatalogProductCard } from "@/components/catalog-product-card";

interface CollectionCatalogViewProps {
  collection: CollectionMeta;
  products: CatalogProduct[];
}

export const CollectionCatalogView: React.FC<CollectionCatalogViewProps> = ({
  collection,
  products,
}) => {
  const isMedicines = collection.department === "medicines";
  const departmentLabel = isMedicines ? "Medicines" : "Daily Wellness";
  const departmentHref = isMedicines ? "/medicines" : "/daily-wellness";

  const siblingCollections = COLLECTIONS_DATA.filter(
    (c) => c.department === collection.department && c.slug !== collection.slug,
  );
  const crossDepartmentCollections = COLLECTIONS_DATA.filter(
    (c) => c.department !== collection.department,
  );

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F] pb-24">
      {/* ── Bespoke Collection Header ────────────────────────────── */}
      <section className="bg-[#F3F0E6] border-b border-[#DCD8CC]">
        <div className="max-w-7xl mx-auto px-6 pt-8 pb-12 lg:pt-10 lg:pb-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#5C6460] mb-6"
          >
            <Link
              href="/"
              className="hover:text-[#1F3A2E] transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#5C6460]/60" />
            <Link
              href={departmentHref}
              className="hover:text-[#1F3A2E] transition-colors"
            >
              {departmentLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#5C6460]/60" />
            <span className="text-[#1C221F] font-medium">
              {collection.title} {collection.serifItalicHighlight}
            </span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl text-[#1C221F] font-normal leading-[1.08] tracking-tight">
                {collection.title}{" "}
                <span className="italic font-normal text-[#1F3A2E]">
                  {collection.serifItalicHighlight}
                </span>
              </h1>
              <p className="text-base text-[#5C6460] leading-relaxed max-w-2xl">
                {collection.leadDescription}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border-l border-[#DCD8CC] pl-5 space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#1F3A2E]">
                  Usage &amp; Care Note
                </p>
                <p className="text-sm text-[#5C6460] leading-relaxed">
                  {collection.usageNote}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Key Highlights with 1px Vertical Dividers */}
          <div className="mt-10 border-t border-[#DCD8CC] pt-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD8CC]">
            {collection.keyHighlights.map((highlight, idx) => (
              <div
                key={highlight}
                className={`py-4 md:py-0 ${
                  idx === 0
                    ? "md:pr-8"
                    : idx === 1
                      ? "md:px-8"
                      : "md:pl-8"
                }`}
              >
                <p className="text-xs font-medium text-[#5C6460] mb-1.5">
                  0{idx + 1}
                </p>
                <p className="text-sm font-medium text-[#1C221F] leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dynamic Product Grid ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-14 lg:py-20">
        {products.length === 0 ? (
          <div className="border-y border-[#DCD8CC] py-16 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[#1C221F]">
              Formulations coming soon
            </h2>
            <p className="text-sm text-[#5C6460]">
              New products added to this collection will appear here
              automatically.
            </p>
            <Link
              href="/shop"
              className="inline-block rounded-md bg-[#1F3A2E] text-[#F7F5EE] px-5 py-2.5 text-sm font-medium hover:bg-[#152920] transition-colors"
            >
              Browse Full Storefront
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {products.map((product) => (
              <CatalogProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ── Sibling Collection Navigation Bar ────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-4">
        <div className="border-t border-[#DCD8CC] pt-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1C221F]">
                Continue exploring {departmentLabel}
              </h2>
              <p className="text-sm text-[#5C6460] mt-1">
                Browse related categories across our family nutrition and
                pharmacy catalog.
              </p>
            </div>
            <Link
              href={departmentHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F3A2E] border-b border-[#1F3A2E] pb-0.5 whitespace-nowrap w-fit"
            >
              All {departmentLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {siblingCollections.map((sib) => (
              <Link
                key={sib.slug}
                href={`/collections/${sib.slug}`}
                className="group border border-[#DCD8CC] bg-[#EFECE4]/50 hover:bg-[#EFECE4] rounded-md p-6 transition-colors flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-[#1C221F] group-hover:text-[#1F3A2E] transition-colors">
                    {sib.title}{" "}
                    <span className="italic font-normal">
                      {sib.serifItalicHighlight}
                    </span>
                  </h3>
                  <p className="text-sm text-[#5C6460] line-clamp-2">
                    {sib.leadDescription}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 shrink-0 text-[#1F3A2E] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

          {crossDepartmentCollections.length > 0 && (
            <div className="pt-4 border-t border-[#DCD8CC]/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#5C6460]">
              <span className="font-medium text-[#1C221F]">
                Also in {isMedicines ? "Daily Wellness" : "Pharmacy"}:
              </span>
              {crossDepartmentCollections.map((other) => (
                <Link
                  key={other.slug}
                  href={`/collections/${other.slug}`}
                  className="hover:text-[#1F3A2E] underline underline-offset-4 decoration-[#DCD8CC] hover:decoration-[#1F3A2E] transition-colors"
                >
                  {other.title} {other.serifItalicHighlight}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
