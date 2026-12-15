import React, { Suspense } from "react";
import type { Metadata } from "next";
import { DailyWellnessExperience } from "@/components/sections/DailyWellnessExperience";

export const metadata: Metadata = {
  title: "Daily Wellness & Nutrition | The Wellness House",
  description:
    "Everyday multivitamin gummies, family protein powders, and liver recovery tablets—no prescription required.",
  alternates: { canonical: "/daily-wellness" },
};

export default function DailyWellnessPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-sm text-[#5E6661]">
          Loading Daily Wellness...
        </div>
      }
    >
      <DailyWellnessExperience />
    </Suspense>
  );
}
