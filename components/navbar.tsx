"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  ShoppingBag,
  User,
  Pill,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "@/context/store-context";

const WELLNESS_DROPDOWN = [
  {
    label: "All Daily Wellness",
    description: "Explore all 9 everyday supplements & nutrition",
    href: "/daily-wellness",
  },
  {
    label: "Gummies",
    description: "Kids, Women's, Men's, Shilajit & Eye Care",
    href: "/daily-wellness?category=Gummies",
  },
  {
    label: "Protein Powders",
    description: "Kids Chocolate & Mom's DHA Vanilla",
    href: "/daily-wellness?category=Protein",
  },
  {
    label: "Liver & Recovery",
    description: "Unflavored daily detox & recovery tablets",
    href: "/daily-wellness?category=Recovery",
  },
];

const RX_DROPDOWN = [
  {
    label: "All Medicines",
    description: "Pharmacist-verified prescription medicines",
    href: "/shop#prescription-medicines",
  },
  {
    label: "Acidity & Gut",
    description: "Pantonex DSR & Rabnex DSR",
    href: "/shop?rx=Acidity+%26+Gut#prescription-medicines",
  },
  {
    label: "Antibiotics",
    description: "Cifnex 200mg, Nexclav CV 625mg & Zithnex 500mg",
    href: "/shop?rx=Antibiotics#prescription-medicines",
  },
  {
    label: "Pain & Swelling",
    description: "Acenex SP",
    href: "/shop?rx=Pain+%26+Swelling#prescription-medicines",
  },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { setIsSearchOpen, setIsCartOpen, cartCount, siteConfig } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"wellness" | "rx" | null>(
    null,
  );
  const [isMounted, setIsMounted] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const openMenu = (menu: "wellness" | "rx") => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 160);
  };

  const displayCartCount = isMounted ? cartCount : 0;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F3]/95 backdrop-blur-lg border-b border-[#1F3A2E]/10 shadow-xs"
          : "bg-[#F7F5EE] border-b border-[#1F3A2E]/8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 sm:gap-6 transition-all duration-300 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="p-2 text-[#1E2421] hover:text-[#1F3A2E] transition-colors rounded-lg"
              aria-label={
                isMobileMenuOpen
                  ? "Close Navigation Menu"
                  : "Open Navigation Menu"
              }
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 hover:opacity-90 transition-opacity py-1.5"
            aria-label="The Wellness House - Home"
          >
            <Image
              src={siteConfig?.logo || "/wellness_house_logo.svg"}
              alt="The Wellness House"
              width={240}
              height={72}
              priority
              className={`w-auto object-contain mix-blend-multiply select-none transition-all duration-300 ${
                isScrolled ? "h-10 sm:h-11" : "h-11 sm:h-12 md:h-14"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8 text-sm font-medium text-[#1E2421]/85"
          >
            <Link
              href="/shop"
              className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                pathname === "/shop"
                  ? "border-[#1F3A2E] text-[#1F3A2E] font-semibold"
                  : "border-transparent hover:text-[#1F3A2E]"
              }`}
            >
              Shop
            </Link>

            {/* Daily Wellness Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => openMenu("wellness")}
              onMouseLeave={scheduleClose}
            >
              <Link
                href="/daily-wellness"
                onClick={() => setOpenDropdown(null)}
                className={`flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap ${
                  openDropdown === "wellness" || pathname === "/daily-wellness"
                    ? "border-[#1F3A2E] text-[#1F3A2E] font-semibold"
                    : "border-transparent hover:text-[#1F3A2E]"
                }`}
              >
                <span>Daily Wellness</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "wellness" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              <AnimatePresence>
                {openDropdown === "wellness" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full mt-1 w-76 rounded-2xl bg-[#FFFEFA] border border-[#1F3A2E]/12 shadow-xl p-2 z-50"
                  >
                    <div className="py-1">
                      {WELLNESS_DROPDOWN.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3 py-2.5 rounded-xl hover:bg-[#F7F5EE] transition-colors"
                        >
                          <div className="text-sm font-semibold text-[#1E2421]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#5E6661] mt-0.5">
                            {item.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Medicines Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => openMenu("rx")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "rx" ? null : "rx")
                }
                className={`flex items-center gap-1.5 py-1 border-b-2 transition-colors whitespace-nowrap ${
                  openDropdown === "rx"
                    ? "border-[#1F3A2E] text-[#1F3A2E] font-semibold"
                    : "border-transparent hover:text-[#1F3A2E]"
                }`}
                aria-expanded={openDropdown === "rx"}
                aria-haspopup="true"
              >
                <span>Medicines</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === "rx" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openDropdown === "rx" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 top-full mt-1 w-76 rounded-2xl bg-[#FFFEFA] border border-[#1F3A2E]/12 shadow-xl p-2 z-50"
                  >
                    <div className="py-1">
                      {RX_DROPDOWN.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3 py-2.5 rounded-xl hover:bg-[#F7F5EE] transition-colors"
                        >
                          <div className="text-sm font-semibold text-[#1E2421]">
                            {item.label}
                          </div>
                          <div className="text-xs text-[#5E6661] mt-0.5">
                            {item.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                pathname === "/about"
                  ? "border-[#1F3A2E] text-[#1F3A2E] font-semibold"
                  : "border-transparent hover:text-[#1F3A2E]"
              }`}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={`py-1 border-b-2 transition-colors whitespace-nowrap ${
                pathname === "/contact"
                  ? "border-[#1F3A2E] text-[#1F3A2E] font-semibold"
                  : "border-transparent hover:text-[#1F3A2E]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Utility Actions (Search, Cart, and Account Button only) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Search */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-[#1E2421]/75 hover:text-[#1F3A2E] transition-colors rounded-full hover:bg-[#1F3A2E]/8"
              aria-label="Search supplements and medicines"
              title="Search products"
              suppressHydrationWarning
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#1E2421]/75 hover:text-[#1F3A2E] transition-colors rounded-full hover:bg-[#1F3A2E]/8 flex items-center justify-center"
              aria-label={`Shopping cart (${displayCartCount} items)`}
              title="Open Cart"
              suppressHydrationWarning
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <AnimatePresence>
                {displayCartCount > 0 && (
                  <motion.span
                    key="cart-badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#1F3A2E] text-[#F7F5EE] text-[10px] font-bold flex items-center justify-center leading-none"
                  >
                    {displayCartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Primary CTA: Account Button */}
            <Link
              href="/account"
              prefetch={false}
              className="px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F7F5EE] bg-[#1F3A2E] hover:bg-[#162B22] rounded-lg btn-primary shadow-xs flex items-center gap-1.5 whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 hidden sm:inline" />
              <span>Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#1F3A2E]/10 bg-[#FFFEFA] overflow-hidden"
          >
            <div className="px-4 py-5 space-y-5">
              <div className="pb-3 border-b border-[#1F3A2E]/10">
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-1.5 text-sm font-semibold text-[#1F3A2E]"
                >
                  Shop All Products
                </Link>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1F3A2E] mb-2">
                  Daily Wellness (No Rx)
                </div>
                <div className="space-y-1 pl-2">
                  {WELLNESS_DROPDOWN.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 text-sm text-[#1E2421] hover:text-[#1F3A2E]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 mb-2">
                  Medicines (Rx Required)
                </div>
                <div className="space-y-1 pl-2">
                  {RX_DROPDOWN.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 text-sm text-[#1E2421] hover:text-[#1F3A2E]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#1F3A2E]/10 flex flex-col gap-2">
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 text-sm font-medium text-[#1E2421]"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2 text-sm font-medium text-[#1E2421]"
                >
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
