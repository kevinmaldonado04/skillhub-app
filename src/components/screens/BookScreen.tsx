"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Gamepad2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Check,
  X,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const dates = [
  { day: "Mon", date: 7, month: "Apr" },
  { day: "Tue", date: 8, month: "Apr" },
  { day: "Wed", date: 9, month: "Apr" },
  { day: "Thu", date: 10, month: "Apr" },
  { day: "Fri", date: 11, month: "Apr" },
  { day: "Sat", date: 12, month: "Apr" },
  { day: "Sun", date: 13, month: "Apr" },
];

const timeSlots = [
  "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
  "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM",
  "11:00 PM",
];

const durations = [
  { hours: 1, pcPrice: 12, ps5Price: 15 },
  { hours: 2, pcPrice: 22, ps5Price: 28 },
  { hours: 3, pcPrice: 29, ps5Price: 39 },
  { hours: 4, pcPrice: 38, ps5Price: 50 },
  { hours: 5, pcPrice: 45, ps5Price: null },
];

export default function BookScreen() {
  const [platform, setPlatform] = useState<"pc" | "ps5">("pc");
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState<number | null>(null);
  const [selectedDuration, setSelectedDuration] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);

  const dur = durations[selectedDuration];
  const price = platform === "pc" ? dur.pcPrice : dur.ps5Price;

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
          Book a <span className="text-[#00e5ff] text-glow-cyan">Station</span>
        </h1>
        <p className="text-sm text-[#8892a4] mt-0.5">Reserve your spot in the arena</p>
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
          onClick={() => setPlatform("pc")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            platform === "pc"
              ? "bg-[rgba(0,229,255,0.1)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)] glow-cyan"
              : "text-[#8892a4] hover:text-[#e8ecf4]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          <Monitor size={18} />
          PC Gaming
        </button>
        <button
          onClick={() => {
            setPlatform("ps5");
            if (selectedDuration === 4) setSelectedDuration(3);
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
            platform === "ps5"
              ? "bg-[rgba(0,229,255,0.1)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)] glow-cyan"
              : "text-[#8892a4] hover:text-[#e8ecf4]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          <Gamepad2 size={18} />
          PlayStation 5
        </button>
      </motion.div>

      {/* Date Picker */}
      <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp} className="mb-5">
        <h3
          className="text-xs font-bold text-[#8892a4] uppercase tracking-widest mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Select Date
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
          {dates.map((d, i) => (
            <button
              key={i}
              onClick={() => setSelectedDate(i)}
              className={`flex flex-col items-center min-w-[56px] py-2.5 px-3 rounded-xl border transition-all duration-200 ${
                selectedDate === i
                  ? "bg-[rgba(0,229,255,0.1)] border-[rgba(0,229,255,0.3)] text-[#00e5ff]"
                  : "bg-[#0d1117] border-[#1a2233] text-[#8892a4] hover:border-[#243044]"
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider font-medium">{d.day}</span>
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {d.date}
              </span>
              <span className="text-[9px] uppercase">{d.month}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Time Slots */}
      <motion.div custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mb-5">
        <h3
          className="text-xs font-bold text-[#8892a4] uppercase tracking-widest mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Start Time
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((time, i) => {
            const taken = i === 2 || i === 5;
            return (
              <button
                key={i}
                onClick={() => !taken && setSelectedTime(i)}
                disabled={taken}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-200 ${
                  taken
                    ? "bg-[#0a0e16] border-[#141c28] text-[#3a4050] cursor-not-allowed line-through"
                    : selectedTime === i
                    ? "bg-[rgba(0,229,255,0.1)] border-[rgba(0,229,255,0.3)] text-[#00e5ff]"
                    : "bg-[#0d1117] border-[#1a2233] text-[#8892a4] hover:border-[#243044]"
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {time}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Duration */}
      <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mb-6">
        <h3
          className="text-xs font-bold text-[#8892a4] uppercase tracking-widest mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Duration
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {durations.map((d, i) => {
            if (platform === "ps5" && d.ps5Price === null) return null;
            const p = platform === "pc" ? d.pcPrice : d.ps5Price;
            return (
              <button
                key={i}
                onClick={() => setSelectedDuration(i)}
                className={`flex flex-col items-center min-w-[72px] py-3 px-4 rounded-xl border transition-all duration-200 ${
                  selectedDuration === i
                    ? "bg-[rgba(0,229,255,0.1)] border-[rgba(0,229,255,0.3)] text-[#00e5ff]"
                    : "bg-[#0d1117] border-[#1a2233] text-[#8892a4] hover:border-[#243044]"
                }`}
              >
                <span
                  className="text-lg font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {d.hours}H
                </span>
                <span className="text-xs font-medium">${p}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Summary & Book Button */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="bg-[#0d1117] border border-[#1a2233] rounded-2xl p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-[#8892a4]">Summary</span>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-[#00e5ff]" />
            <span className="text-xs text-[#8892a4]">
              {dur.hours}hr • {platform === "pc" ? "PC" : "PS5"}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium text-[#e8ecf4]">
              {dates[selectedDate].day}, {dates[selectedDate].month} {dates[selectedDate].date}
            </p>
            <p className="text-xs text-[#8892a4]">
              {selectedTime !== null ? timeSlots[selectedTime] : "Select a time"}
            </p>
          </div>
          <p
            className="text-2xl font-bold text-[#00e5ff] text-glow-cyan"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ${price}
          </p>
        </div>
        <button
          onClick={() => selectedTime !== null && setShowConfirm(true)}
          className={`w-full py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all active:scale-[0.97] ${
            selectedTime !== null
              ? "bg-[#00e5ff] text-[#06080f] hover:bg-[#00ccee]"
              : "bg-[#1a2233] text-[#5a6478] cursor-not-allowed"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          {selectedTime !== null ? "Confirm Booking" : "Select a Time to Continue"}
        </button>
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0d1117] border border-[#1a2233] rounded-2xl p-6 w-full max-w-sm glow-cyan"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[rgba(0,229,255,0.1)] flex items-center justify-center">
                  <Check size={32} className="text-[#00e5ff]" />
                </div>
              </div>
              <h3
                className="text-xl font-bold text-center text-[#e8ecf4] mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Booking Confirmed!
              </h3>
              <p className="text-sm text-[#8892a4] text-center mb-5">
                Your station is reserved. See you at the arena!
              </p>
              <div className="bg-[#06080f] rounded-xl p-3 mb-5 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#8892a4]">Platform</span>
                  <span className="text-[#e8ecf4] font-medium">{platform === "pc" ? "PC Gaming" : "PlayStation 5"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8892a4]">Date</span>
                  <span className="text-[#e8ecf4] font-medium">{dates[selectedDate].day}, {dates[selectedDate].month} {dates[selectedDate].date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8892a4]">Time</span>
                  <span className="text-[#e8ecf4] font-medium">{selectedTime !== null && timeSlots[selectedTime]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8892a4]">Duration</span>
                  <span className="text-[#e8ecf4] font-medium">{dur.hours} hour{dur.hours > 1 ? "s" : ""}</span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#1a2233]">
                  <span className="text-[#8892a4] font-medium">Total</span>
                  <span className="text-[#00e5ff] font-bold">${price}</span>
                </div>
              </div>
              <button
                onClick={() => setShowConfirm(false)}
                className="w-full py-3 rounded-xl bg-[#00e5ff] text-[#06080f] font-bold text-sm tracking-wide hover:bg-[#00ccee] transition-all active:scale-[0.97]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
