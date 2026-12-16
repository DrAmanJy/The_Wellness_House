"use client";

import React from "react";
import Image from "next/image";
import type { StorefrontProduct } from "@/lib/storefront-catalog";

interface ProductVisualProps {
  product: StorefrontProduct;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = "",
}) => {
  if (product.imageUrl) {
    const secondary =
      product.galleryImages && product.galleryImages.length > 1
        ? product.galleryImages[1]
        : null;
    return (
      <div
        className={`group/image relative w-full h-full bg-[#FBF9F4] flex items-center justify-center p-4 ${className}`}
      >
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className={`object-contain p-3 transition-all duration-500 group-hover/image:scale-105 ${
            secondary ? "group-hover/image:opacity-0" : ""
          }`}
        />
        {secondary && (
          <Image
            src={secondary}
            alt={`${product.title} alternate view`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-contain p-3 opacity-0 transition-all duration-500 group-hover/image:opacity-100 group-hover/image:scale-105"
          />
        )}
      </div>
    );
  }

  // Protein Canisters (Items 6-7)
  if (product.category === "Protein") {
    const isChocolate = product.slug === "kids-protein-powder";
    const accent = isChocolate ? "#6D4C3D" : "#D4B483";
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-b from-[#F7F5EE] to-[#EFECE2] flex items-center justify-center p-5 ${className}`}
      >
        <svg
          viewBox="0 0 220 220"
          className="w-40 h-40 drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
          aria-label={product.title}
        >
          {/* Shadow */}
          <ellipse cx="110" cy="196" rx="58" ry="9" fill="#1F3A2E" opacity="0.08" />
          {/* Canister Lid */}
          <rect x="64" y="34" width="92" height="18" rx="6" fill="#1F3A2E" />
          <rect x="68" y="37" width="84" height="4" rx="2" fill="#2D5141" />
          {/* Canister Body */}
          <rect x="60" y="50" width="100" height="140" rx="12" fill="#FFFEFA" stroke="#1F3A2E" strokeOpacity="0.14" strokeWidth="1.5" />
          {/* Label Band */}
          <rect x="60" y="76" width="100" height="86" fill="#1F3A2E" />
          <rect x="60" y="152" width="100" height="10" fill={accent} />
          {/* Label Typography */}
          <text x="110" y="98" textAnchor="middle" fill="#CAD6BC" fontSize="7" fontFamily="sans-serif" letterSpacing="1.8">
            THE WELLNESS HOUSE
          </text>
          <text x="110" y="118" textAnchor="middle" fill="#F7F5EE" fontSize="11" fontWeight="600" fontFamily="serif">
            {isChocolate ? "KIDS PROTEIN" : "MOM'S DHA"}
          </text>
          <text x="110" y="135" textAnchor="middle" fill="#F7F5EE" fillOpacity="0.85" fontSize="8" fontFamily="sans-serif">
            {product.flavour}
          </text>
          <text x="110" y="178" textAnchor="middle" fill="#5E6661" fontSize="7.5" fontFamily="sans-serif">
            {product.packSize}
          </text>
        </svg>
      </div>
    );
  }

  // Unflavored Recovery Tablets (Items 8-9)
  if (product.category === "Recovery") {
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-b from-[#F7F5EE] to-[#EFECE2] flex items-center justify-center p-5 ${className}`}
      >
        <svg
          viewBox="0 0 220 220"
          className="w-40 h-40 drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
          aria-label={product.title}
        >
          <ellipse cx="110" cy="194" rx="50" ry="8" fill="#1F3A2E" opacity="0.08" />
          {/* Cap */}
          <rect x="78" y="34" width="64" height="22" rx="5" fill="#1F3A2E" />
          <rect x="82" y="38" width="56" height="5" rx="2" fill="#2D5141" />
          {/* Neck */}
          <rect x="84" y="56" width="52" height="10" fill="#D5D0C3" />
          {/* Bottle Body */}
          <rect x="66" y="64" width="88" height="124" rx="16" fill="#4A3525" />
          <rect x="71" y="69" width="12" height="112" rx="6" fill="#FFFFFF" opacity="0.08" />
          {/* Clinical Label */}
          <rect x="66" y="88" width="88" height="76" fill="#FAF8F3" />
          <rect x="66" y="88" width="88" height="6" fill="#1F3A2E" />
          <text x="110" y="110" textAnchor="middle" fill="#5E6661" fontSize="6.5" fontFamily="sans-serif" letterSpacing="1.4">
            DAILY RECOVERY
          </text>
          <text x="110" y="128" textAnchor="middle" fill="#1E2421" fontSize="10.5" fontWeight="600" fontFamily="serif">
            {product.slug === "liver-detox-tablet" ? "LIVER DETOX" : "AFTER-ALCOHOL"}
          </text>
          <text x="110" y="144" textAnchor="middle" fill="#1F3A2E" fontSize="7.5" fontFamily="sans-serif">
            {product.packSize}
          </text>
        </svg>
      </div>
    );
  }

  // Prescription Medicines: Blister Pack & Pharmacy Box (Items 10-15)
  const isCapsule = product.format === "SR Capsules";
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-b from-[#F7F5EE] to-[#EDEAE0] flex items-center justify-center p-5 ${className}`}
    >
      <svg
        viewBox="0 0 240 220"
        className="w-44 h-40 drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
        aria-label={product.title}
      >
        <ellipse cx="120" cy="194" rx="74" ry="8" fill="#1F3A2E" opacity="0.08" />
        {/* Pharmacy Outer Carton */}
        <rect x="34" y="46" width="118" height="136" rx="8" fill="#FFFEFA" stroke="#1F3A2E" strokeOpacity="0.18" strokeWidth="1.5" />
        <rect x="34" y="46" width="118" height="28" rx="8" fill="#1F3A2E" />
        <rect x="34" y="64" width="118" height="10" fill="#1F3A2E" />
        <text x="46" y="64" fill="#F7F5EE" fontSize="8" fontWeight="600" fontFamily="sans-serif" letterSpacing="1">
          RX PHARMACY
        </text>
        {/* Rx Badge on Box */}
        <rect x="46" y="86" width="24" height="14" rx="4" fill="#FEF3C7" stroke="#D97706" strokeOpacity="0.4" />
        <text x="58" y="96" textAnchor="middle" fill="#92400E" fontSize="8" fontWeight="700" fontFamily="sans-serif">
          Rx
        </text>
        <text x="46" y="120" fill="#1E2421" fontSize="11.5" fontWeight="700" fontFamily="serif">
          {product.title}
        </text>
        <text x="46" y="136" fill="#5E6661" fontSize="8" fontFamily="sans-serif">
          {product.format}
        </text>
        <text x="46" y="164" fill="#1F3A2E" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">
          {product.packSize}
        </text>

        {/* Blister Strip Beside Box */}
        <rect x="136" y="68" width="68" height="114" rx="8" fill="#E5E9EC" stroke="#94A3B8" strokeWidth="1.2" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            {isCapsule ? (
              <>
                <rect x="148" y={82 + row * 24} width="18" height="11" rx="5.5" fill="#1F3A2E" />
                <rect x="157" y={82 + row * 24} width="9" height="11" rx="4.5" fill="#FAF8F3" />
                <rect x="174" y={82 + row * 24} width="18" height="11" rx="5.5" fill="#1F3A2E" />
                <rect x="183" y={82 + row * 24} width="9" height="11" rx="4.5" fill="#FAF8F3" />
              </>
            ) : (
              <>
                <circle cx="156" cy={88 + row * 24} r="7" fill="#FFFEFA" stroke="#CBD5E1" strokeWidth="1" />
                <circle cx="184" cy={88 + row * 24} r="7" fill="#FFFEFA" stroke="#CBD5E1" strokeWidth="1" />
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};
