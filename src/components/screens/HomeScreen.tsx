"use client";

import { motion } from "framer-motion";
import {
  Gamepad2,
  Clock,
  Zap,
  Users,
  ChevronRight,
  MapPin,
  Trophy,
  Star,
  Wifi,
} from "lucide-react";
import type { Tab } from "../BottomNav";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

export default function HomeScreen({ onNavigate }: { onNavigate: (tab: Tab) => void }) {
  const isOpen = true; // Hardcoded for demo

  return (
    <div className="px-4 pt-14 pb-24 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <p className="text-[#8892a4] text-sm">Welcome to</p>
          <h1
            className="text-2xl font-bold tracking-wide text-glow-cyan"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="text-[#00e5ff]">SKILL</span>
            <span className="text-[#e8ecf4]">HUB</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
              isOpen
                ? "bg-[rgba(0,255,136,0.1)] text-[#00ff88] border border-[rgba(0,255,136,0.2)]"
                : "bg-[rgba(181,37,37,0.1)] text-[#B52525] border border-[rgba(181,37,37,0.2)]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isOpen ? "bg-[#00ff88] animate-pulse" : "bg-[#B52525]"
              }`}
            />
            {isOpen ? "Open Now" : "Closed"}
          </span>
        </div>
      </motion.div>

      {/* Hero Card */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0d1117] to-[#0a0f18] border border-[#1a2233] p-5 mb-5 glow-cyan"
      >
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(0,229,255,0.08),transparent_70%)]" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Gamepad2 size={18} className="text-[#00e5ff]" />
            <span
              className="text-sm font-semibold text-[#00e5ff] uppercase tracking-widest"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cyber Arena
            </span>
          </div>
          <h2
            className="text-xl font-bold mb-1 text-[#e8ecf4]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to Game?
          </h2>
          <p className="text-[#8892a4] text-sm mb-4">
            High-end PCs & PS5 stations with premium peripherals, waiting for you.
          </p>
          <button
            onClick={() => onNavigate("book")}
            className="inline-flex items-center gap-2 bg-[#00e5ff] text-[#06080f] px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide hover:bg-[#00ccee] transition-all active:scale-95"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book a Station
            <ChevronRight size={16} />
          </button>
        </div>
      </motion.div>

      {/* Quick Actions Grid */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="grid grid-cols-2 gap-3 mb-5"
      >
        <button
          onClick={() => onNavigate("stations")}
          className="flex items-center gap-3 bg-[#0d1117] border border-[#1a2233] rounded-xl p-4 hover:border-[#243044] transition-all active:scale-[0.97]"
        >
          <div className="w-10 h-10 rounded-lg bg-[rgba(0,229,255,0.08)] flex items-center justify-center">
            <Zap size={20} className="text-[#00e5ff]" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-[#e8ecf4]" style={{ fontFamily: "var(--font-display)" }}>
              12 Open
            </p>
            <p className="text-[10px] text-[#8892a4]">Stations</p>
          </div>
        </button>
        <button
          onClick={() => onNavigate("events")}
          className="flex items-center gap-3 bg-[#0d1117] border border-[#1a2233] rounded-xl p-4 hover:border-[#243044] transition-all active:scale-[0.97]"
        >
          <div className="w-10 h-10 rounded-lg bg-[rgba(181,37,37,0.1)] flex items-center justify-center">
            <Trophy size={20} className="text-[#B52525]" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-[#e8ecf4]" style={{ fontFamily: "var(--font-display)" }}>
              2 Events
            </p>
            <p className="text-[10px] text-[#8892a4]">This Week</p>
          </div>
        </button>
      </motion.div>

      {/* Featured Tournament */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl bg-[#0d1117] border border-[#1a2233] p-4 mb-5"
      >
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#B52525] to-transparent" />
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-[#B52525]" />
            <span
              className="text-xs font-bold text-[#B52525] uppercase tracking-widest"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Featured Event
            </span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(181,37,37,0.15)] text-[#B52525] font-medium">
            Apr 12
          </span>
        </div>
        <h3
          className="text-lg font-bold text-[#e8ecf4] mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Valorant Friday Night Showdown
        </h3>
        <p className="text-sm text-[#8892a4] mb-3">
          5v5 tournament • $200 prize pool • 16 slots remaining
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-[#8892a4]" />
            <span className="text-xs text-[#8892a4]">24/40 registered</span>
          </div>
          <button
            onClick={() => onNavigate("events")}
            className="text-xs font-semibold text-[#00e5ff] flex items-center gap-1 hover:underline"
            style={{ fontFamily: "var(--font-display)" }}
          >
            View Details <ChevronRight size={14} />
          </button>
        </div>
      </motion.div>

      {/* Today's Hours & Info */}
      <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp}>
        <h3
          className="text-sm font-bold text-[#8892a4] uppercase tracking-widest mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Info
        </h3>
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3.5">
            <Clock size={18} className="text-[#00e5ff] shrink-0" />
            <div>
              <p className="text-sm font-medium text-[#e8ecf4]">Today&apos;s Hours</p>
              <p className="text-xs text-[#8892a4]">3:00 PM – 3:00 AM (Fri–Sun)</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3.5">
            <MapPin size={18} className="text-[#00e5ff] shrink-0" />
            <div>
              <p className="text-sm font-medium text-[#e8ecf4]">5050 Rocklin Rd, Ste A-4</p>
              <p className="text-xs text-[#8892a4]">Rocklin, CA 95677</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3.5">
            <Wifi size={18} className="text-[#00e5ff] shrink-0" />
            <div>
              <p className="text-sm font-medium text-[#e8ecf4]">Free Wi-Fi</p>
              <p className="text-xs text-[#8892a4]">High-speed for all guests</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Gold Membership CTA */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-5"
      >
        <button
          onClick={() => onNavigate("pricing")}
          className="w-full relative overflow-hidden rounded-2xl border border-[rgba(255,184,0,0.2)] p-4 bg-gradient-to-r from-[rgba(255,184,0,0.05)] to-[rgba(255,184,0,0.02)] active:scale-[0.98] transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[rgba(255,184,0,0.1)] flex items-center justify-center">
              <Star size={20} className="text-[#ffb800]" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-bold text-[#ffb800]" style={{ fontFamily: "var(--font-display)" }}>
                Go Gold — $49.99/mo
              </p>
              <p className="text-xs text-[#8892a4]">
                Free daily hours, priority booking & more
              </p>
            </div>
            <ChevronRight size={18} className="text-[#ffb800]" />
          </div>
        </button>
      </motion.div>
    </div>
  );
}
