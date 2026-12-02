"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Video,
  ReceiptIndianRupee,
  Award,
  ShieldCheck,
  Play,
  Sparkles,
} from "lucide-react";
import { useGavora } from "@/context/GavoraContext";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function TrustStrip() {
  const { heroProperties, openPropertyModal } = useGavora();
  const sampleHeroProp = heroProperties[0];

  return (
    <section
      id="verified-promise"
      className="bg-[#FAF6EE] py-20 sm:py-24 px-4 sm:px-8 border-b border-[#071A3A]/8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-[#C9972B]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Gavora Trust Promise</span>
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#071A3A] mt-2 leading-[1.08]">
            Hospitality stripped of{" "}
            <span className="italic font-medium text-[#C9972B]">
              illusions &amp; fine print.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            &ldquo;See the real stay. Know the real price. Book with
            confidence.&rdquo; Every property in our Uttarakhand collection passes
            physical verification before going live.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Large Dark Navy Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="lg:col-span-7 rounded-3xl bg-[#071A3A] text-white p-7 sm:p-9 border border-[#C9972B]/30 relative overflow-hidden flex flex-col justify-between min-h-[280px] shadow-xl"
          >
            <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#C9972B]/10 blur-3xl pointer-events-none" />

            <div className="flex flex-wrap items-center justify-between gap-3 relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-[#C9972B]/15 border border-[#C9972B]/40 flex items-center justify-center">
                <Video className="w-5 h-5 text-[#C9972B]" />
              </div>

              <button
                type="button"
                onClick={() =>
                  sampleHeroProp && openPropertyModal(sampleHeroProp.id, "video")
                }
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#C9972B] text-[#F5E8C2] hover:text-[#071A3A] border border-[#C9972B]/40 text-xs font-semibold transition-all cursor-pointer"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9972B] group-hover:bg-[#071A3A] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9972B] group-hover:bg-[#071A3A]" />
                </span>
                <Play className="w-3 h-3 fill-current" />
                <span>Verified Reel Preview</span>
              </button>
            </div>

            <div className="relative z-10 mt-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                01 · Unedited Walkthroughs
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-4xl font-semibold text-[#F5E8C2] mt-1.5">
                See the Real Stay
              </h3>
              <p className="text-sm text-slate-300 mt-2.5 max-w-xl leading-relaxed">
                Continuous, uncut daylight walkthrough videos filmed on-site by
                GAVORA inspectors across Rishikesh, Mussoorie, Nainital, and
                Kumaon—zero fisheye distortion or stale stock photos.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Tall Gold-Accent Transparency Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-5 lg:row-span-2 rounded-3xl bg-white p-7 sm:p-8 border border-[#C9972B]/35 shadow-sm flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#071A3A] via-[#C9972B] to-[#071A3A]" />

            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#F5E8C2]/70 border border-[#C9972B]/40 flex items-center justify-center">
                <ReceiptIndianRupee className="w-5 h-5 text-[#071A3A]" />
              </div>
              <span className="inline-block mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9972B]">
                02 · Total Price Integrity
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#071A3A] mt-1.5">
                Zero Hidden Fees
              </h3>
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                Exact final INR amount including 12% GST shown upfront before
                checkout. Never get blindsided by surprise platform convenience
                fees on the payment screen.
              </p>
            </div>

            {/* Mini Upfront Ledger Preview */}
            <div className="mt-7 rounded-2xl bg-[#FAF6EE] border border-[#C9972B]/30 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Nightly Tariff (2 nights)</span>
                <span className="font-semibold text-[#071A3A]">₹22,000</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>GST (12%)</span>
                <span className="font-semibold text-[#071A3A]">₹2,640</span>
              </div>
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Platform Convenience Fee</span>
                <span>₹0</span>
              </div>
              <div className="pt-2.5 border-t border-[#071A3A]/10 flex justify-between text-sm font-bold text-[#071A3A]">
                <span>Exact Final Total</span>
                <span>₹24,640</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Compact Curated Stays & Fine Dine */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.14, ease: LUXURY_EASE }}
            className="lg:col-span-4 rounded-3xl bg-white p-7 border border-[#071A3A]/10 shadow-xs hover:border-[#C9972B]/50 transition-colors flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F5E8C2]/65 border border-[#C9972B]/35 flex items-center justify-center">
              <Award className="w-5 h-5 text-[#071A3A]" />
            </div>
            <div className="mt-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C9972B]">
                03 · Selective Curation
              </span>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#071A3A] mt-1">
                Handpicked Stays &amp; Fine Dine
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Only top-vetted boutique hotels, heritage homestays, forest
                lodges, and mountain dining spaces earn GAVORA verification.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Compact Instant Confirmation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
            className="lg:col-span-3 rounded-3xl bg-[#F5E8C2]/45 p-7 border border-[#C9972B]/35 flex flex-col justify-between"
          >
            <div className="w-10 h-10 rounded-xl bg-[#071A3A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#C9972B]" />
            </div>
            <div className="mt-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#071A3A]/70">
                04 · Live Sync
              </span>
              <h3 className="font-serif-luxury text-xl font-semibold text-[#071A3A] mt-1">
                Instant Confirmation &amp; Fair Cancellations
              </h3>
              <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                Direct hotel inventory sync with clear cancellation tracking and
                HQ-backed refunds.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
