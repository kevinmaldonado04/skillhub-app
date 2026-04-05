"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Gamepad2,
  Star,
  Clock,
  Gift,
  CalendarCheck,
  Trophy,
  Check,
  Sparkles,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const pcPricing = [
  { time: "1H", regular: 12, gold: 9 },
  { time: "2H", regular: 22, gold: 16 },
  { time: "3H", regular: 29, gold: 23 },
  { time: "4H", regular: 38, gold: 30 },
  { time: "5H", regular: 45, gold: 35 },
];

const ps5Pricing = [
  { time: "1H", regular: 15, gold: 12 },
  { time: "2H", regular: 28, gold: 24 },
  { time: "3H", regular: 39, gold: 35 },
  { time: "4H", regular: 50, gold: 42 },
];

const goldBenefits = [
  { icon: Clock, text: "3 Free PC Hours monthly" },
  { icon: Gamepad2, text: "2 Free Hours daily (Sun–Thu)" },
  { icon: Gift, text: "1 Free Soda per visit" },
  { icon: Star, text: "20% off all sessions" },
  { icon: CalendarCheck, text: "Priority booking" },
  { icon: Trophy, text: "Members-only tournaments" },
];

export default function PricingScreen() {
  const [activeTab, setActiveTab] = useState<"pc" | "ps5">("pc");
  const pricing = activeTab === "pc" ? pcPricing : ps5Pricing;

  return (
    <div className="px-4 pt-14 pb-28 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1
          className="text-2xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Pricing & <span className="text-[#00e5ff] text-glow-cyan">Membership</span>
        </h1>
        <p className="text-sm text-[#8892a4] mt-0.5">Pick your play style</p>
      </motion.div>

      {/* Platform Toggle */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex bg-[#0d1117] rounded-xl border border-[#1a2233] p-1 mb-5"
      >
        <button
          onClick={() => setActiveTab("pc")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === "pc"
              ? "bg-[rgba(0,229,255,0.1)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)]"
              : "text-[#8892a4]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          <Monitor size={18} />
          PC Gaming
        </button>
        <button
          onClick={() => setActiveTab("ps5")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === "ps5"
              ? "bg-[rgba(0,229,255,0.1)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)]"
              : "text-[#8892a4]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          <Gamepad2 size={18} />
          PlayStation 5
        </button>
      </motion.div>

      {/* Specs Tag */}
      <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp} className="mb-4">
        <div className="flex items-center gap-2 px-3 py-2 bg-[rgba(0,229,255,0.04)] border border-[rgba(0,229,255,0.1)] rounded-lg">
          <Sparkles size={14} className="text-[#00e5ff]" />
          <p className="text-xs text-[#8892a4]">
            {activeTab === "pc"
              ? "RTX 5060 • AMD Ryzen 7 • 200Hz Monitors • Premium Peripherals"
              : "Large Displays • Premium Seating • Latest Titles"}
          </p>
        </div>
      </motion.div>

      {/* Pricing Table */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="bg-[#0d1117] border border-[#1a2233] rounded-2xl overflow-hidden mb-5"
      >
        {/* Table Header */}
        <div className="grid grid-cols-3 bg-[#080c16] border-b border-[#1a2233] px-4 py-3">
          <span
            className="text-xs font-bold text-[#8892a4] uppercase tracking-widest"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Time
          </span>
          <span
            className="text-xs font-bold text-[#8892a4] uppercase tracking-widest text-center"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Regular
          </span>
          <span
            className="text-xs font-bold text-[#ffb800] uppercase tracking-widest text-right flex items-center justify-end gap-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <Star size={10} fill="#ffb800" />
            Gold
          </span>
        </div>
        {/* Rows */}
        {pricing.map((row, i) => (
          <div
            key={i}
            className={`grid grid-cols-3 px-4 py-3.5 ${
              i < pricing.length - 1 ? "border-b border-[#141c28]" : ""
            }`}
          >
            <span
              className="text-sm font-bold text-[#e8ecf4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {row.time}
            </span>
            <span className="text-sm text-[#8892a4] text-center">${row.regular}</span>
            <span className="text-sm font-semibold text-[#ffb800] text-right">
              ${row.gold}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Day Pass */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="bg-[#0d1117] border border-[#1a2233] rounded-2xl p-4 mb-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3
              className="text-base font-bold text-[#e8ecf4] mb-0.5"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Day Pass
            </h3>
            <p className="text-xs text-[#8892a4]">
              Arcades, Wi-Fi, board games & community area
            </p>
          </div>
          <div className="text-right">
            <p
              className="text-2xl font-bold text-[#00e5ff] text-glow-cyan"
              style={{ fontFamily: "var(--font-display)" }}
            >
              $20
            </p>
            <p className="text-[10px] text-[#8892a4]">per day</p>
          </div>
        </div>
      </motion.div>

      {/* Gold Membership Card */}
      <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}>
        <div className="relative overflow-hidden rounded-2xl border border-[rgba(255,184,0,0.25)] bg-gradient-to-br from-[rgba(255,184,0,0.08)] via-[#0d1117] to-[rgba(255,184,0,0.03)]">
          {/* Top accent */}
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#ffb800] to-transparent" />
          <div className="absolute top-0 right-0 w-40 h-40 bg-[radial-gradient(circle,rgba(255,184,0,0.06),transparent_70%)]" />

          <div className="relative p-5">
            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[rgba(255,184,0,0.15)] flex items-center justify-center">
                <Star size={18} className="text-[#ffb800]" fill="#ffb800" />
              </div>
              <div>
                <h3
                  className="text-lg font-bold text-[#ffb800]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Gold Membership
                </h3>
                <p className="text-xs text-[#8892a4]">The ultimate arena pass</p>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-1 mb-4">
              <span
                className="text-3xl font-bold text-[#ffb800]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                $49.99
              </span>
              <span className="text-sm text-[#8892a4]">/month</span>
            </div>

            {/* Benefits */}
            <div className="space-y-2.5 mb-5">
              {goldBenefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-[rgba(255,184,0,0.08)] flex items-center justify-center shrink-0">
                    <b.icon size={14} className="text-[#ffb800]" />
                  </div>
                  <span className="text-sm text-[#e8ecf4]">{b.text}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ffb800] to-[#ff9500] text-[#06080f] font-bold text-sm tracking-wide hover:from-[#ffc520] hover:to-[#ffaa00] transition-all active:scale-[0.97]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Join Gold Membership
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
