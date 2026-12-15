"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F3A2E] text-[#F7F5EE] pt-16 pb-10 border-t border-[#162B22]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5EE]/15">
          {/* Column 1: Brand Statement */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-serif text-lg tracking-[0.14em] uppercase text-[#F7F5EE]">
              THE WELLNESS HOUSE
            </div>
            <p className="text-sm text-[#D4DFD9] max-w-sm leading-relaxed">
              Thoughtfully formulated daily gummies and family nutrition,
              alongside licensed prescription medicines—delivered with clinical
              restraint and care.
            </p>
          </div>

          {/* Columns 2-4 */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Shop
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    All 15 Formulations
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-wellness"
                    className="hover:text-white transition-colors"
                  >
                    Daily Wellness
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-wellness?category=Gummies"
                    className="hover:text-white transition-colors"
                  >
                    Multivitamin Gummies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-wellness?category=Protein"
                    className="hover:text-white transition-colors"
                  >
                    Family Proteins
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Pharmacy &amp; Care
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
                <li>
                  <Link
                    href="/shop#prescription-medicines"
                    className="hover:text-white transition-colors"
                  >
                    Prescription Medicines (Rx)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#prescription-concierge"
                    className="hover:text-white transition-colors"
                  >
                    Upload Prescription
                  </Link>
                </li>
                <li>
                  <Link
                    href="/account"
                    className="hover:text-white transition-colors"
                  >
                    My Account &amp; Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact Pharmacy Team
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#our-standards"
                    className="hover:text-white transition-colors"
                  >
                    Our Standards
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-white transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Regulatory Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#CAD6BC]/85">
          <p>
            Prescription medicines are dispensed strictly against a valid
            doctor&apos;s prescription and verified by licensed pharmacists.
          </p>
          <span className="shrink-0">
            © {new Date().getFullYear()} The Wellness House (thewellnesshouse.ca)
          </span>
        </div>
      </div>
    </footer>
  );
};
