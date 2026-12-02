"use client";

import React from "react";
import { Video, ReceiptIndianRupee, Award } from "lucide-react";

const TRUST_CARDS = [
  {
    icon: Video,
    title: "Verified Real Photos & Videos",
    subtitle: "No misleading edited photos",
    description:
      "Our Uttarakhand field auditors shoot uncut daylight room walkthroughs so what you see on screen is the exact sanctuary you walk into.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "100% Transparent Pricing",
    subtitle: "Taxes & final price shown upfront",
    description:
      "Every nightly tariff displays exact 12% GST and ₹0 hidden platform fees before you click pay. Zero checkout shocks, ever.",
  },
  {
    icon: Award,
    title: "Curated Uttarakhand Stays",
    subtitle: "Handpicked hotels, resorts, homestays & dining",
    description:
      "Only vetted properties across Rishikesh, Mussoorie, Nainital, Jim Corbett, Mukteshwar & Dehradun earn the GAVORA Gold Seal.",
  },
];

export default function TrustStrip() {
  return (
    <section
      id="why-gavora"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {TRUST_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[#C9972B]/50 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-11 h-11 rounded-xl bg-[#F5E8C2]/70 border border-[#C9972B]/40 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#071A3A]" />
                </div>
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#C9972B]">
                    {card.subtitle}
                  </span>
                  <h2 className="font-serif-luxury text-lg font-semibold text-[#071A3A] mt-0.5">
                    {card.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
