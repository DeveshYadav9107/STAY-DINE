"use client";

import React from "react";
import CinematicHero from "@/components/customer/CinematicHero";
import TrustStrip from "@/components/customer/TrustStrip";
import PropertyListings from "@/components/customer/PropertyListings";
import PropertyDetailModal from "@/components/customer/PropertyDetailModal";
import MyBookingsDrawer from "@/components/customer/MyBookingsDrawer";
import CustomerFooter from "@/components/customer/CustomerFooter";

export default function CustomerView() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <main className="flex-1">
        <CinematicHero />
        <TrustStrip />
        <PropertyListings />
      </main>
      <CustomerFooter />
      <PropertyDetailModal />
      <MyBookingsDrawer />
    </div>
  );
}
