import React, { Suspense } from "react";
import type { Metadata } from "next";
import { StorefrontCatalog } from "@/components/sections/StorefrontCatalog";

export const metadata: Metadata = {
  title: "Shop All Supplements & Medicines (Rx) | The Wellness House",
  description:
    "Browse our full catalog of daily multivitamin gummies, family protein powders, liver recovery tablets, and pharmacist-verified prescription medicines.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-[#5C6460]">
          Loading shop catalog...
        </div>
      }
    >
      <StorefrontCatalog />
    </Suspense>
  );
}
