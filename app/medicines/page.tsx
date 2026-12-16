"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Search, Upload, X } from "lucide-react";
import { PRODUCTS_DATA, type CollectionSlug } from "@/data/products";
import { CatalogProductCard } from "@/components/catalog-product-card";
import { useStore } from "@/context/store-context";

type MedicineTab = "all" | "acidity-gut" | "antibiotics" | "pain-swelling";

const MEDICINE_TABS: { key: MedicineTab; label: string }[] = [
  { key: "all", label: "All Medicines" },
  { key: "acidity-gut", label: "Acidity & Gut" },
  { key: "antibiotics", label: "Antibiotics" },
  { key: "pain-swelling", label: "Pain & Swelling" },
];

export default function MedicinesPage() {
  const { rxUploads, attachRxFile, removeRxFile, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<MedicineTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const attachedRx = rxUploads["general"];

  const allMedicines = useMemo(
    () => PRODUCTS_DATA.filter((p) => p.department === "medicines"),
    [],
  );

  const heroMedicineBoxes = useMemo(
    () =>
      ["pantonex-dsr", "rabnex-dsr", "cifnex-200mg", "nexclav-cv-625mg"]
        .map((slug) => allMedicines.find((m) => m.slug === slug))
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    [allMedicines],
  );

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMedicines.filter((p) => {
      if (
        activeTab !== "all" &&
        p.collectionSlug !== (activeTab as CollectionSlug)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.benefit.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        (p.saltComposition && p.saltComposition.toLowerCase().includes(q))
      );
    });
  }, [allMedicines, activeTab, searchQuery]);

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

  return (
    <div className="bg-[#F7F5EE] text-[#1C221F] pb-24">
      {/* Shared Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
        className="hidden"
        onChange={(e) => handleRxFile(e.target.files?.[0])}
      />

      {/* ── Unique Clinical Pharmacy Hero Banner ───────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-8">
        <div className="rounded-2xl overflow-hidden bg-[#EFECE4] border border-[#DCD8CC] grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 lg:p-14 flex flex-col justify-center">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C221F] font-normal leading-tight">
              Prescription Medicines &amp;{" "}
              <span className="italic font-normal text-[#1F3A2E]">
                Licensed Pharmacy Care.
              </span>
            </h1>
            <p className="text-sm lg:text-base text-[#5C6460] mt-4 max-w-xl leading-relaxed">
              Genuine formulations for acidity, pain relief, and bacterial
              infections—dispensed strictly against a valid doctor&apos;s
              prescription and verified by our licensed pharmacist before
              dispatch.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md bg-[#1F3A2E] hover:bg-[#152920] text-[#F7F5EE] px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                {attachedRx
                  ? "Replace Prescription (JPG, PNG, PDF)"
                  : "Upload Prescription (JPG, PNG, PDF)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("rx-concierge")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="rounded-md border border-[#1C221F] text-[#1C221F] hover:bg-[#F7F5EE] px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                How Rx Verification Works
              </button>
            </div>

            {attachedRx && (
              <div className="mt-4 inline-flex items-center gap-3 rounded-md bg-[#F7F5EE] border border-[#DCD8CC] px-3.5 py-2 text-xs text-[#1C221F] w-fit">
                <span>
                  Attached:{" "}
                  <strong className="font-semibold">
                    {attachedRx.fileName}
                  </strong>{" "}
                  ({(attachedRx.fileSize / 1024).toFixed(1)} KB)
                </span>
                <button
                  type="button"
                  onClick={() => removeRxFile("general")}
                  className="text-[#5C6460] hover:text-[#1C221F] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[380px] bg-[#E5E0D5] flex flex-col justify-between p-6 border-t lg:border-t-0 lg:border-l border-[#DCD8CC]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#F7F5EE] border border-[#DCD8CC] px-2.5 py-1 text-[11px] font-medium text-[#1F3A2E]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Pharmacist-Verified Dispensary</span>
              </span>
              <span className="bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-sm text-[11px] font-medium">
                Rx Required
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-4">
              {heroMedicineBoxes.map((med) => (
                <Link
                  key={med.id}
                  href={`/wellness/${med.slug}`}
                  className="group rounded-lg bg-[#F7F5EE] border border-[#DCD8CC] p-3 flex flex-col items-center gap-1.5 hover:border-[#1F3A2E]/40 transition-colors"
                >
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={med.image}
                      alt={med.name}
                      fill
                      sizes="(max-width: 1024px) 40vw, 180px"
                      className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-[11px] font-semibold text-[#1C221F] line-clamp-1">
                      {med.name}
                    </p>
                    <p className="text-[10px] text-[#5C6460]">
                      {med.flavourOrFormat}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <p className="text-[11px] text-[#5C6460]">
              Schedule H formulations packed in moisture-protected sealed strips.
            </p>
          </div>
        </div>
      </section>

      {/* ── Salt & Symptom Search Bar ──────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#DCD8CC] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {MEDICINE_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1F3A2E] text-[#F7F5EE] border border-[#1F3A2E]"
                      : "bg-white border border-[#DCD8CC] text-[#1C221F] hover:border-[#1F3A2E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-96 shrink-0">
            <Search className="w-4 h-4 text-[#5C6460] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by brand name, generic salt, or symptom..."
              aria-label="Search by brand name, generic salt, or symptom"
              className="w-full pl-9 pr-8 py-2 rounded-md bg-white border border-[#DCD8CC] text-xs sm:text-sm text-[#1C221F] placeholder:text-[#5C6460] focus:outline-hidden focus:border-[#1F3A2E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6460] hover:text-[#1C221F]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Clinical Medicine Grid ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        {filteredMedicines.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#DCD8CC] rounded-lg">
            <p className="text-sm text-[#5C6460]">
              No medicines match your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2.5 rounded-md bg-[#1F3A2E] text-[#F7F5EE] text-xs font-medium cursor-pointer"
            >
              Show All Medicines
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {filteredMedicines.map((medicine) => (
              <CatalogProductCard
                key={medicine.id}
                product={medicine}
                onRequireRx={() => {
                  document
                    .getElementById("rx-concierge")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  fileInputRef.current?.click();
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Fast-Track Prescription Concierge Banner ───────────── */}
      <section id="rx-concierge" className="max-w-7xl mx-auto px-6 scroll-mt-24">
        <div className="bg-[#1F3A2E] text-[#F7F5EE] rounded-2xl p-8 lg:p-10 my-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal">
                Fast-Track Prescription Concierge
              </h2>
              <p className="text-sm text-[#D4DFD9] max-w-2xl leading-relaxed">
                Every prescription order goes through a three-step clinical
                verification process before leaving our dispensary.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/15">
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium tracking-widest uppercase text-[#C8DDD0]">
                  01 Upload Prescription
                </div>
                <p className="text-xs text-[#E5EDE8] leading-relaxed">
                  Share a clear photo or PDF of your valid doctor&apos;s
                  prescription.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium tracking-widest uppercase text-[#C8DDD0]">
                  02 Pharmacist Review
                </div>
                <p className="text-xs text-[#E5EDE8] leading-relaxed">
                  Our licensed pharmacy team verifies salt composition, dosage,
                  and validity.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium tracking-widest uppercase text-[#C8DDD0]">
                  03 Sealed Doorstep Delivery
                </div>
                <p className="text-xs text-[#E5EDE8] leading-relaxed">
                  Dispatched in moisture-protected, tamper-evident pharmacy
                  packaging.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#152920] border border-white/15 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <p className="font-serif text-lg text-[#F7F5EE]">
                {attachedRx
                  ? "Prescription Attached"
                  : "Submit Your Prescription"}
              </p>
              <p className="text-xs text-[#D4DFD9] leading-relaxed">
                {attachedRx
                  ? `${attachedRx.fileName} (${(attachedRx.fileSize / 1024).toFixed(1)} KB) is ready for pharmacist verification.`
                  : "Accepted formats: JPG, PNG, or PDF up to 10 MB."}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#F7F5EE] hover:bg-white text-[#1F3A2E] px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>
                  {attachedRx
                    ? "Replace Prescription File"
                    : "Choose Prescription File"}
                </span>
              </button>
              {attachedRx && (
                <button
                  type="button"
                  onClick={() => removeRxFile("general")}
                  className="w-full rounded-md border border-white/25 px-4 py-2 text-xs text-[#D4DFD9] hover:text-white transition-colors cursor-pointer"
                >
                  Remove Attached File
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
