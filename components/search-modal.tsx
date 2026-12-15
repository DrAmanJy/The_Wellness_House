"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { useStore } from "@/context/store-context";
import { STOREFRONT_PRODUCTS } from "@/lib/storefront-catalog";
import { formatPrice } from "@/lib/pricing";
import { ProductVisual } from "@/components/product-visual";

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const handleClose = () => {
    setIsSearchOpen(false);
    setQuery("");
  };

  const filteredProducts =
    query.trim() === ""
      ? []
      : STOREFRONT_PRODUCTS.filter((p) => {
          const q = query.toLowerCase();
          return (
            p.title.toLowerCase().includes(q) ||
            p.benefit.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.activeIngredients.toLowerCase().includes(q) ||
            (p.flavour && p.flavour.toLowerCase().includes(q)) ||
            (p.format && p.format.toLowerCase().includes(q))
          );
        });

  const popularQueries = [
    "Kids Multivitamin",
    "Pantonex DSR",
    "Mom's DHA Protein",
    "Liver Detox",
    "Zithnex 500mg",
    "Eye Care Gummies",
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#1E2421]/60 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      <div className="min-h-screen px-4 text-center flex items-start justify-center pt-20 sm:pt-28">
        <div className="inline-block w-full max-w-2xl bg-[#FFFEFA] rounded-2xl text-left overflow-hidden shadow-2xl border border-[#1F3A2E]/12 z-10">
          {/* Search Input */}
          <div className="p-4 sm:p-5 border-b border-[#1F3A2E]/10 flex items-center gap-3 bg-[#F7F5EE]">
            <Search className="w-5 h-5 text-[#1F3A2E] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gummies, protein powders, liver care, or Rx medicines..."
              className="w-full bg-transparent text-base text-[#1E2421] placeholder:text-[#5E6661]/70 focus:outline-hidden font-sans"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs text-[#5E6661] hover:text-[#1F3A2E] px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              className="p-1.5 text-[#5E6661] hover:text-[#1F3A2E] rounded-full hover:bg-[#1F3A2E]/10 transition-colors"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Suggestions */}
          {query.trim() === "" && (
            <div className="p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5E6661] mb-3">
                Popular Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {popularQueries.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#F7F5EE] text-[#1F3A2E] hover:bg-[#1F3A2E]/10 border border-[#1F3A2E]/12 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results */}
          {query.trim() !== "" && (
            <div className="max-h-96 overflow-y-auto p-4 divide-y divide-[#1F3A2E]/8">
              {filteredProducts.length === 0 ? (
                <div className="py-10 text-center text-[#5E6661]">
                  <p className="font-serif text-lg text-[#1E2421] mb-1">
                    No matching products found
                  </p>
                  <p className="text-sm">
                    Try searching for a supplement name, symptom, or medicine.
                  </p>
                </div>
              ) : (
                filteredProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/wellness/${p.slug}`}
                    onClick={handleClose}
                    className="w-full text-left py-3 px-2 flex items-center justify-between gap-4 hover:bg-[#F7F5EE] rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F7F5EE] border border-[#1F3A2E]/10 shrink-0">
                        <ProductVisual product={p} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-base font-medium text-[#1E2421] truncate">
                            {p.title}
                          </span>
                        </div>
                        <p className="text-xs text-[#5E6661] truncate mt-0.5">
                          {p.benefit}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-sm font-semibold text-[#1E2421] tabular-nums">
                        {formatPrice(p.price)}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#1F3A2E]" />
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
