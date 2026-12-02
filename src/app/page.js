"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGavora } from "@/context/GavoraContext";
import RoleSwitcherBar from "@/components/RoleSwitcherBar";
import ToastBanner from "@/components/ToastBanner";
import CustomerView from "@/components/customer/CustomerView";
import PartnerDashboard from "@/components/partner/PartnerDashboard";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function HomePage() {
  const { activeRole } = useGavora();

  return (
    <div className="min-h-screen flex flex-col">
      <RoleSwitcherBar />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeRole}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1"
        >
          {activeRole === "customer" && <CustomerView />}
          {activeRole === "partner" && <PartnerDashboard />}
          {activeRole === "admin" && <AdminDashboard />}
        </motion.div>
      </AnimatePresence>

      <ToastBanner />
    </div>
  );
}
