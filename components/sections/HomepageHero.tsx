"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, FlaskConical } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export const HomepageHero: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 overflow-hidden bg-[#F7F5EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
          {/* Left Column: Clear Value Proposition */}
          <div className="w-full lg:w-[50%] space-y-6 sm:space-y-7 text-left z-10">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="w-6 h-[1.5px] bg-[#1F3A2E]" />
              <span className="text-xs tracking-[0.2em] uppercase text-[#1F3A2E] font-semibold">
                EVERYDAY NUTRITION &amp; TRUSTED HEALTHCARE
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] text-[#1E2421] font-medium tracking-tight leading-[1.08]"
            >
              Everyday Health Made Simple.{" "}
              <span className="text-[#1F3A2E]">
                Trusted Care for Your Family.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-[#5E6661] max-w-[520px] leading-relaxed"
            >
              From daily multivitamin gummies and family protein powders to
              doctor-prescribed medicines—delivered safely to your door.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Link
                href="/daily-wellness"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#1F3A2E] text-[#F7F5EE] text-sm font-semibold rounded-xl hover:bg-[#162B22] transition-all duration-200 shadow-sm"
              >
                <span>Shop Daily Wellness</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/shop#prescription-medicines"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#FFFEFA] text-[#1F3A2E] border border-[#1F3A2E]/25 hover:border-[#1F3A2E] text-sm font-semibold rounded-xl hover:bg-[#F1F5EB] transition-all duration-200"
              >
                <span>Order Medicines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Trust Bar */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-[#1E2421]/80 border-t border-[#1F3A2E]/10"
            >
              <span className="inline-flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4 text-[#1F3A2E]" />
                <span>Lab-Tested Formulations</span>
              </span>
              <span className="text-[#1F3A2E]/30 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1F3A2E]" />
                <span>Pharmacist-Verified Rx Orders</span>
              </span>
              <span className="text-[#1F3A2E]/30 hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#1F3A2E]" />
                <span>Safe Doorstep Delivery</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column: Clean Supplement & Pharmacy Product Showcase */}
          <div className="w-full lg:w-[50%]">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden bg-[#EFECE2] border border-[#1F3A2E]/12 shadow-[0_20px_50px_-15px_rgba(31,58,46,0.16)]"
            >
              <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full">
                <Image
                  src="/images/hero-showcase.jpg"
                  alt="The Wellness House daily supplement gummy jars, family protein canister, and prescription medicine blister packs"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2421]/45 via-transparent to-transparent pointer-events-none" />

                {/* Category Clarity Overlay Pills */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-2">
                  <div className="bg-[#FFFEFA]/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#1F3A2E]/10 shadow-sm">
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#1F3A2E]">
                      Daily Wellness
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#1E2421]">
                      Gummies, Protein &amp; Liver Care
                    </span>
                  </div>
                  <div className="bg-[#FFFEFA]/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-amber-300/60 shadow-sm">
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-amber-800">
                      Licensed Pharmacy
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#1E2421]">
                      Doctor-Prescribed Rx Medicines
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
