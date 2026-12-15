"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, FlaskConical } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F3A2E] text-[#F7F5EE] border-t border-[#162B22] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5EE]/12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CAD6BC]">
              The Wellness House
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F5EE] font-medium leading-tight">
              Everyday Nutrition &amp; Trusted Pharmacy Care.
            </h3>
            <p className="text-sm text-[#F7F5EE]/80 max-w-md leading-relaxed">
              We make family health simple—bringing together lab-tested daily
              supplements and pharmacist-verified prescription medicines in one
              trustworthy storefront.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#CAD6BC]">
              <span className="inline-flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5" />
                Lab-Tested Nutrition
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Licensed Pharmacy Rx
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                Safe Doorstep Delivery
              </span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Daily Wellness
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F5EE]/85">
                <li>
                  <Link
                    href="/daily-wellness?category=Gummies"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Multivitamin Gummies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-wellness?category=Protein"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Family Protein Powders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-wellness?category=Recovery"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Liver &amp; Recovery Tablets
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop#shop-by-need"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Shop by Health Need
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Medicines
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F5EE]/85">
                <li>
                  <Link
                    href="/shop?rx=Acidity+%26+Gut#prescription-medicines"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Acidity &amp; Gut
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?rx=Antibiotics#prescription-medicines"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Antibiotics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?rx=Pain+%26+Swelling#prescription-medicines"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Pain &amp; Swelling
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Support &amp; Account
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F5EE]/85">
                <li>
                  <Link
                    href="/account"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    My Account &amp; Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Contact Pharmacy Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-[#CAD6BC] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Medical & Pharmacy Disclaimer */}
        <div className="py-6 border-b border-[#F7F5EE]/12 text-xs text-[#CAD6BC]/75 space-y-2 leading-relaxed">
          <p>
            <strong className="text-[#F7F5EE]">
              Pharmacy &amp; Medical Disclaimer:
            </strong>{" "}
            Daily wellness supplements are designed to support general nutrition
            and are not intended to diagnose, treat, cure, or prevent any
            disease. Prescription (Rx) medicines are dispensed strictly against
            a valid doctor&apos;s prescription after verification by our
            licensed pharmacy team.
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#CAD6BC]/75 gap-4">
          <span>
            © {new Date().getFullYear()} The Wellness House
            (thewellnesshouse.ca). All rights reserved.
          </span>
          <span>Safe Doorstep Delivery · Pharmacist-Verified Rx Care</span>
        </div>
      </div>
    </footer>
  );
};
