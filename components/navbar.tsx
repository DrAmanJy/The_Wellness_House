"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Menu,
  X,
  ShoppingBag,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "@/context/store-context";

const WELLNESS_DROPDOWN = [
  {
    label: "All Daily Wellness",
    description: "Everyday gummies, proteins & recovery",
    href: "/daily-wellness",
  },
  {
    label: "Gummies",
    description: "Plant-based daily vitamins & vitality",
    href: "/collections/gummies",
  },
  {
    label: "Protein Powders",
    description: "Clean family & maternal nutrition",
    href: "/collections/protein-powders",
  },
  {
    label: "Liver & Recovery",
    description: "Daily detox & next-day recovery tablets",
    href: "/collections/liver-recovery",
  },
];

const MEDICINES_DROPDOWN = [
  {
    label: "All Medicines",
    description: "Pharmacist-verified prescription care",
    href: "/medicines",
  },
  {
    label: "Acidity & Gut",
    description: "Acid reflux, heartburn & gas relief",
    href: "/collections/acidity-gut",
  },
  {
    label: "Antibiotics",
    description: "Targeted bacterial infection treatments",
    href: "/collections/antibiotics",
  },
  {
    label: "Pain & Swelling",
    description: "Joint pain & inflammation relief",
    href: "/collections/pain-swelling",
  },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { setIsSearchOpen, setIsCartOpen, cartCount, siteConfig } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    "wellness" | "medicines" | null
  >(null);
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

  const openMenu = (menu: "wellness" | "medicines") => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const scheduleClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const displayCartCount = isMounted ? cartCount : 0;

  const isWellnessRoute =
    pathname === "/daily-wellness" ||
    pathname === "/collections/gummies" ||
    pathname === "/collections/protein-powders" ||
    pathname === "/collections/liver-recovery";

  const isMedicinesRoute =
    pathname === "/medicines" ||
    pathname === "/collections/acidity-gut" ||
    pathname === "/collections/antibiotics" ||
    pathname === "/collections/pain-swelling";

  const linkClass = (active: boolean) =>
    `py-1.5 border-b-[1.5px] transition-colors whitespace-nowrap ${
      active
        ? "border-[#1F3A2E] text-[#1F3A2E] font-medium"
        : "border-transparent text-[#1C221F]/85 hover:text-[#1F3A2E]"
    }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-[#F7F5EE]/95 backdrop-blur border-b border-[#DCD8CC] shadow-xs"
          : "bg-[#F7F5EE] border-b border-[#DCD8CC]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle */}
        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="p-2 -ml-2 text-[#1C221F] hover:text-[#1F3A2E] transition-colors rounded-md"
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

        {/* Left: Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 hover:opacity-90 transition-opacity py-1"
          aria-label="The Wellness House - Home"
        >
          <Image
            src={siteConfig?.logo || "/wellness_house_logo.svg"}
            alt="The Wellness House"
            width={220}
            height={68}
            priority
            className="w-auto object-contain mix-blend-multiply select-none h-10 sm:h-11 md:h-12"
          />
        </Link>

        {/* Center Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 lg:gap-8 text-sm whitespace-nowrap"
        >
          <Link href="/shop" className={linkClass(pathname === "/shop")}>
            Shop
          </Link>

          {/* Daily Wellness Dropdown */}
          <div
            className="relative py-2 flex items-center gap-1"
            onMouseEnter={() => openMenu("wellness")}
            onMouseLeave={scheduleClose}
          >
            <Link
              href="/daily-wellness"
              onClick={() => setOpenDropdown(null)}
              className={linkClass(
                isWellnessRoute || openDropdown === "wellness",
              )}
            >
              Daily Wellness
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === "wellness" ? null : "wellness")
              }
              aria-label="Toggle Daily Wellness menu"
              aria-expanded={openDropdown === "wellness"}
              aria-haspopup="true"
              className="p-0.5 text-[#1C221F]/75 hover:text-[#1F3A2E] cursor-pointer"
            ></button>
          </div>

          {/* Medicines Dropdown */}
          <div
            className="relative py-2 flex items-center gap-1"
            onMouseEnter={() => openMenu("medicines")}
            onMouseLeave={scheduleClose}
          >
            <Link
              href="/medicines"
              onClick={() => setOpenDropdown(null)}
              className={linkClass(
                isMedicinesRoute || openDropdown === "medicines",
              )}
            >
              Medicines
            </Link>
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "medicines" ? null : "medicines",
                )
              }
              aria-label="Toggle Medicines menu"
              aria-expanded={openDropdown === "medicines"}
              aria-haspopup="true"
              className="p-0.5 text-[#1C221F]/75 hover:text-[#1F3A2E] cursor-pointer"
            ></button>
          </div>

          <Link href="/about" className={linkClass(pathname === "/about")}>
            About
          </Link>

          <Link href="/contact" className={linkClass(pathname === "/contact")}>
            Contact
          </Link>
        </nav>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-[#1C221F]/80 hover:text-[#1F3A2E] transition-colors rounded-md hover:bg-[#EFECE4] cursor-pointer"
            aria-label="Search products"
            title="Search products"
            suppressHydrationWarning
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <Link
            href="/account"
            prefetch={false}
            className={`p-2 transition-colors rounded-md hover:bg-[#EFECE4] flex items-center justify-center ${
              pathname.startsWith("/account")
                ? "text-[#1F3A2E]"
                : "text-[#1C221F]/80 hover:text-[#1F3A2E]"
            }`}
            aria-label="Account"
            title="Account"
          >
            <User className="w-[18px] h-[18px]" />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-[#1C221F]/80 hover:text-[#1F3A2E] transition-colors rounded-md hover:bg-[#EFECE4] flex items-center justify-center cursor-pointer"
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
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-sm bg-[#1F3A2E] text-[#F7F5EE] text-[10px] font-bold flex items-center justify-center leading-none"
                >
                  {displayCartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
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
            className="lg:hidden border-t border-[#DCD8CC] bg-[#F7F5EE] overflow-hidden"
          >
            <div className="px-6 py-5 space-y-5">
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-1 text-sm font-medium text-[#1C221F] hover:text-[#1F3A2E]"
              >
                Shop All Products
              </Link>

              <div className="pt-2 border-t border-[#DCD8CC] space-y-1">
                <div className="text-xs font-medium uppercase tracking-wider text-[#5C6460] mb-1">
                  Daily Wellness
                </div>
                {WELLNESS_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 pl-2 text-sm text-[#1C221F] hover:text-[#1F3A2E]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-[#DCD8CC] space-y-1">
                <div className="text-xs font-medium uppercase tracking-wider text-[#5C6460] mb-1">
                  Medicines
                </div>
                {MEDICINES_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-1.5 pl-2 text-sm text-[#1C221F] hover:text-[#1F3A2E]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-2 border-t border-[#DCD8CC] flex flex-col gap-2">
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-[#1C221F]"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-[#1C221F]"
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
