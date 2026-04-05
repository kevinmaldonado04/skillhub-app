"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Gamepad2, Wifi, X } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

type StationStatus = "available" | "occupied" | "reserved";

interface Station {
  id: string;
  label: string;
  status: StationStatus;
  game?: string;
  timeLeft?: string;
}

const pcStations: Station[] = [
  { id: "pc1", label: "PC 01", status: "available" },
  { id: "pc2", label: "PC 02", status: "occupied", game: "Valorant", timeLeft: "1h 23m" },
  { id: "pc3", label: "PC 03", status: "available" },
  { id: "pc4", label: "PC 04", status: "occupied", game: "CS2", timeLeft: "0h 45m" },
  { id: "pc5", label: "PC 05", status: "available" },
  { id: "pc6", label: "PC 06", status: "reserved", timeLeft: "in 30m" },
  { id: "pc7", label: "PC 07", status: "available" },
  { id: "pc8", label: "PC 08", status: "occupied", game: "League of Legends", timeLeft: "2h 10m" },
  { id: "pc9", label: "PC 09", status: "available" },
  { id: "pc10", label: "PC 10", status: "available" },
  { id: "pc11", label: "PC 11", status: "occupied", game: "Fortnite", timeLeft: "0h 15m" },
  { id: "pc12", label: "PC 12", status: "available" },
  { id: "pc13", label: "PC 13", status: "occupied", game: "Apex Legends", timeLeft: "1h 50m" },
  { id: "pc14", label: "PC 14", status: "available" },
  { id: "pc15", label: "PC 15", status: "available" },
  { id: "pc16", label: "PC 16", status: "reserved", timeLeft: "in 1h" },
];

const ps5Stations: Station[] = [
  { id: "ps1", label: "PS5 A", status: "occupied", game: "FIFA 25", timeLeft: "0h 55m" },
  { id: "ps2", label: "PS5 B", status: "available" },
  { id: "ps3", label: "PS5 C", status: "available" },
  { id: "ps4", label: "PS5 D", status: "occupied", game: "GTA Online", timeLeft: "1h 30m" },
];

const statusConfig = {
  available: {
    color: "#00ff88",
    bg: "rgba(0,255,136,0.08)",
    border: "rgba(0,255,136,0.25)",
    label: "Available",
  },
  occupied: {
    color: "#B52525",
    bg: "rgba(181,37,37,0.08)",
    border: "rgba(181,37,37,0.25)",
    label: "Occupied",
  },
  reserved: {
    color: "#ffb800",
    bg: "rgba(255,184,0,0.08)",
    border: "rgba(255,184,0,0.25)",
    label: "Reserved",
  },
};

export default function StationsScreen() {
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const availPC = pcStations.filter((s) => s.status === "available").length;
  const availPS5 = ps5Stations.filter((s) => s.status === "available").length;

  return (
    <div className="px-4 pt-14 pb-28 max-w-lg mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5"
      >
        <h1
          className="text-2xl font-bold tracking-wide"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Station <span className="text-[#00e5ff] text-glow-cyan">Map</span>
        </h1>
        <p className="text-sm text-[#8892a4] mt-0.5">Real-time availability</p>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex gap-3 mb-5"
      >
        <div className="flex-1 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3 flex items-center gap-3">
          <Monitor size={18} className="text-[#00e5ff]" />
          <div>
            <p
              className="text-lg font-bold text-[#e8ecf4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {availPC}/{pcStations.length}
            </p>
            <p className="text-[10px] text-[#8892a4] uppercase tracking-wider">PCs Open</p>
          </div>
        </div>
        <div className="flex-1 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3 flex items-center gap-3">
          <Gamepad2 size={18} className="text-[#00e5ff]" />
          <div>
            <p
              className="text-lg font-bold text-[#e8ecf4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {availPS5}/{ps5Stations.length}
            </p>
            <p className="text-[10px] text-[#8892a4] uppercase tracking-wider">PS5s Open</p>
          </div>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex gap-4 mb-5"
      >
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: cfg.color }}
            />
            <span className="text-xs text-[#8892a4]">{cfg.label}</span>
          </div>
        ))}
      </motion.div>

      {/* PC Stations Grid */}
      <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Monitor size={16} className="text-[#00e5ff]" />
          <h3
            className="text-sm font-bold text-[#8892a4] uppercase tracking-widest"
            style={{ fontFamily: "var(--font-display)" }}
          >
            PC Stations
          </h3>
        </div>

        {/* Visual Floor Map */}
        <div className="bg-[#0d1117] border border-[#1a2233] rounded-2xl p-4 grid-pattern">
          {/* Row Labels */}
          <div className="grid grid-cols-4 gap-2.5">
            {pcStations.map((s) => {
              const cfg = statusConfig[s.status];
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStation(s)}
                  className="relative flex flex-col items-center py-3 px-1 rounded-xl border transition-all duration-200 active:scale-[0.93]"
                  style={{
                    backgroundColor: cfg.bg,
                    borderColor: cfg.border,
                  }}
                >
                  <Monitor
                    size={20}
                    style={{ color: cfg.color }}
                    className="mb-1"
                  />
                  <span
                    className="text-[11px] font-bold"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: cfg.color,
                    }}
                  >
                    {s.label.replace("PC ", "")}
                  </span>
                  {s.status === "occupied" && s.timeLeft && (
                    <span className="text-[8px] text-[#8892a4] mt-0.5">{s.timeLeft}</span>
                  )}
                  {s.status === "available" && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* PS5 Stations */}
      <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Gamepad2 size={16} className="text-[#00e5ff]" />
          <h3
            className="text-sm font-bold text-[#8892a4] uppercase tracking-widest"
            style={{ fontFamily: "var(--font-display)" }}
          >
            PlayStation 5
          </h3>
        </div>
        <div className="bg-[#0d1117] border border-[#1a2233] rounded-2xl p-4 grid-pattern">
          <div className="grid grid-cols-4 gap-2.5">
            {ps5Stations.map((s) => {
              const cfg = statusConfig[s.status];
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStation(s)}
                  className="relative flex flex-col items-center py-3 px-1 rounded-xl border transition-all duration-200 active:scale-[0.93]"
                  style={{
                    backgroundColor: cfg.bg,
                    borderColor: cfg.border,
                  }}
                >
                  <Gamepad2
                    size={20}
                    style={{ color: cfg.color }}
                    className="mb-1"
                  />
                  <span
                    className="text-[11px] font-bold"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: cfg.color,
                    }}
                  >
                    {s.label.replace("PS5 ", "")}
                  </span>
                  {s.status === "occupied" && s.timeLeft && (
                    <span className="text-[8px] text-[#8892a4] mt-0.5">{s.timeLeft}</span>
                  )}
                  {s.status === "available" && (
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Last updated */}
      <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}>
        <div className="flex items-center justify-center gap-1.5 text-[#5a6478] text-xs">
          <Wifi size={12} />
          <span>Last updated: just now</span>
        </div>
      </motion.div>

      {/* Station Detail Modal */}
      <AnimatePresence>
        {selectedStation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setSelectedStation(null)}
          >
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#0d1117] border-t border-[#1a2233] rounded-t-2xl p-5 w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-lg font-bold text-[#e8ecf4]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selectedStation.label}
                </h3>
                <button
                  onClick={() => setSelectedStation(null)}
                  className="w-8 h-8 rounded-lg bg-[#1a2233] flex items-center justify-center"
                >
                  <X size={16} className="text-[#8892a4]" />
                </button>
              </div>
              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{
                      backgroundColor: statusConfig[selectedStation.status].color,
                    }}
                  />
                  <span className="text-sm" style={{ color: statusConfig[selectedStation.status].color }}>
                    {statusConfig[selectedStation.status].label}
                  </span>
                </div>
                {selectedStation.game && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8892a4]">Now Playing</span>
                    <span className="text-[#e8ecf4] font-medium">{selectedStation.game}</span>
                  </div>
                )}
                {selectedStation.timeLeft && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8892a4]">
                      {selectedStation.status === "reserved" ? "Starts" : "Time Left"}
                    </span>
                    <span className="text-[#e8ecf4] font-medium">{selectedStation.timeLeft}</span>
                  </div>
                )}
              </div>
              {selectedStation.status === "available" && (
                <button
                  onClick={() => setSelectedStation(null)}
                  className="w-full py-3.5 rounded-xl bg-[#00e5ff] text-[#06080f] font-bold text-sm tracking-wide active:scale-[0.97] transition-all"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Book This Station
                </button>
              )}
              {selectedStation.status === "occupied" && (
                <button
                  onClick={() => setSelectedStation(null)}
                  className="w-full py-3.5 rounded-xl bg-[#1a2233] text-[#8892a4] font-bold text-sm tracking-wide"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Notify When Available
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
