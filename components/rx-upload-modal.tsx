"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  UploadCloud,
  FileText,
  Trash2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/store-context";

export const RxUploadModal: React.FC = () => {
  const {
    isRxUploadModalOpen,
    setIsRxUploadModalOpen,
    rxUploads,
    attachRxFile,
    removeRxFile,
    showToast,
  } = useStore();

  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isRxUploadModalOpen) {
        setIsRxUploadModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isRxUploadModalOpen, setIsRxUploadModalOpen]);

  if (!isRxUploadModalOpen) return null;

  const generalRx = rxUploads["general"];

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    const extAllowed = /\.(jpe?g|png|pdf)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extAllowed) {
      showToast(
        "Unsupported file format",
        "Please upload a JPG, PNG, or PDF prescription.",
        "error",
      );
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast(
        "File too large",
        "Prescription file must be under 10 MB.",
        "error",
      );
      return;
    }
    attachRxFile("general", {
      fileName: file.name,
      fileSize: file.size,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#1E2421]/55 backdrop-blur-xs"
          onClick={() => setIsRxUploadModalOpen(false)}
        />

        <div className="min-h-screen px-4 py-12 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="rx-upload-modal-title"
            className="relative z-10 w-full max-w-lg bg-[#FFFEFA] rounded-3xl border border-[#1F3A2E]/12 shadow-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Licensed Pharmacy Verification</span>
                </span>
                <h2
                  id="rx-upload-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-[#1E2421] font-medium"
                >
                  Upload Your Prescription
                </h2>
                <p className="text-sm text-[#5E6661] mt-1">
                  Attach a clear photo or PDF of your doctor&apos;s prescription.
                  Our pharmacists verify every Rx order before dispatch.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsRxUploadModalOpen(false)}
                className="p-2 rounded-full text-[#5E6661] hover:text-[#1E2421] hover:bg-[#F7F5EE] transition-colors"
                aria-label="Close upload modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {generalRx ? (
              <div className="p-4 rounded-2xl bg-[#F7F5EE] border border-[#1F3A2E]/20 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-6 h-6 text-[#1F3A2E] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E2421] truncate">
                      {generalRx.fileName}
                    </p>
                    <p className="text-xs text-[#5E6661]">
                      {(generalRx.fileSize / 1024).toFixed(1)} KB · Attached to
                      your Rx order
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeRxFile("general")}
                  className="p-2 text-[#5E6661] hover:text-red-700 transition-colors"
                  aria-label="Remove prescription"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFile(e.dataTransfer.files?.[0]);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
                  dragActive
                    ? "border-[#1F3A2E] bg-[#1F3A2E]/5"
                    : "border-[#1F3A2E]/25 bg-[#F7F5EE]/70 hover:border-[#1F3A2E]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <UploadCloud className="w-8 h-8 text-[#1F3A2E] mx-auto mb-2.5" />
                <p className="text-sm font-semibold text-[#1E2421]">
                  Click to upload or drag &amp; drop prescription
                </p>
                <p className="text-xs text-[#5E6661] mt-1">
                  Accepts JPG, PNG, or PDF (max 10 MB)
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/shop#prescription-medicines"
                onClick={() => setIsRxUploadModalOpen(false)}
                className="flex-1 py-3 px-5 rounded-xl bg-[#1F3A2E] hover:bg-[#162B22] text-[#F7F5EE] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <span>Browse Prescription Medicines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
