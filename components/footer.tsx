"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1F3A2E] text-[#F7F5EE] pt-16 pb-10 border-t border-[#162B22]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F5EE]/15">
          {/* Brand Statement */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-serif text-lg tracking-[0.14em] uppercase text-[#F7F5EE]">
              THE WELLNESS HOUSE
            </div>
            <p className="text-sm text-[#D4DFD9] max-w-sm leading-relaxed">
              Thoughtfully formulated daily nutrition for modern families.
            </p>
          </div>

          {/* Clean Navigation Links */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Daily Nutrition
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
                <li>
                  <Link
                    href="/#daily-gummies"
                    className="hover:text-white transition-colors"
                  >
                    Daily Gummies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#protein-recovery"
                    className="hover:text-white transition-colors"
                  >
                    Protein &amp; Recovery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#routine"
                    className="hover:text-white transition-colors"
                  >
                    Daily Routine
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                The House
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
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
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#CAD6BC] mb-4">
                Account &amp; Info
              </h4>
              <ul className="space-y-2.5 text-sm text-[#E5EDE8]">
                <li>
                  <Link
                    href="/account"
                    className="hover:text-white transition-colors"
                  >
                    My Account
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

        {/* Clean Copyright Bar (No Rx disclaimers on homepage) */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#CAD6BC]/85">
          <span>
            © {new Date().getFullYear()} The Wellness House
            (thewellnesshouse.ca). All rights reserved.
          </span>
          <span>100% Plant-Based &amp; Lab-Tested Daily Nutrition</span>
        </div>
      </div>
    </footer>
  );
};
