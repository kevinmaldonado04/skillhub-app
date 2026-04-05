"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Users,
  Clock,
  Calendar,
  ChevronRight,
  Swords,
  Flame,
  Sparkles,
  Check,
  MapPin,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

interface GameEvent {
  id: string;
  title: string;
  game: string;
  date: string;
  time: string;
  format: string;
  prize: string;
  slots: { taken: number; total: number };
  status: "open" | "filling" | "full" | "live";
  featured?: boolean;
  icon: typeof Trophy;
}

const events: GameEvent[] = [
  {
    id: "1",
    title: "Friday Night Showdown",
    game: "Valorant",
    date: "Apr 11",
    time: "7:00 PM",
    format: "5v5 • Single Elimination",
    prize: "$200 Prize Pool",
    slots: { taken: 24, total: 40 },
    status: "open",
    featured: true,
    icon: Swords,
  },
  {
    id: "2",
    title: "Battle Royale Blitz",
    game: "Fortnite",
    date: "Apr 12",
    time: "5:00 PM",
    format: "Solo • 3 Rounds",
    prize: "$100 + In-Store Credit",
    slots: { taken: 14, total: 16 },
    status: "filling",
    icon: Flame,
  },
  {
    id: "3",
    title: "FIFA 25 Cup",
    game: "FIFA 25",
    date: "Apr 13",
    time: "4:00 PM",
    format: "1v1 • Double Elimination",
    prize: "5 Free Hours + Merch",
    slots: { taken: 8, total: 16 },
    status: "open",
    icon: Trophy,
  },
  {
    id: "4",
    title: "League Night",
    game: "League of Legends",
    date: "Apr 18",
    time: "6:00 PM",
    format: "5v5 • Best of 3",
    prize: "$300 Prize Pool",
    slots: { taken: 0, total: 20 },
    status: "open",
    icon: Sparkles,
  },
];

const statusBadge = {
  open: { text: "Open", color: "#00ff88", bg: "rgba(0,255,136,0.1)", border: "rgba(0,255,136,0.2)" },
  filling: { text: "Filling Fast", color: "#ffb800", bg: "rgba(255,184,0,0.1)", border: "rgba(255,184,0,0.2)" },
  full: { text: "Full", color: "#B52525", bg: "rgba(181,37,37,0.1)", border: "rgba(181,37,37,0.2)" },
  live: { text: "LIVE", color: "#B52525", bg: "rgba(181,37,37,0.15)", border: "rgba(181,37,37,0.3)" },
};

export default function EventsScreen() {
  const [rsvpd, setRsvpd] = useState<Set<string>>(new Set());

  const toggleRsvp = (id: string) => {
    setRsvpd((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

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
          Tournaments & <span className="text-[#B52525] text-glow-red">Events</span>
        </h1>
        <p className="text-sm text-[#8892a4] mt-0.5">Compete. Win. Repeat.</p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex gap-3 mb-5"
      >
        <div className="flex-1 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3 text-center">
          <p
            className="text-xl font-bold text-[#00e5ff]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {events.length}
          </p>
          <p className="text-[10px] text-[#8892a4] uppercase tracking-wider">Upcoming</p>
        </div>
        <div className="flex-1 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3 text-center">
          <p
            className="text-xl font-bold text-[#B52525]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            $600+
          </p>
          <p className="text-[10px] text-[#8892a4] uppercase tracking-wider">In Prizes</p>
        </div>
        <div className="flex-1 bg-[#0d1117] border border-[#1a2233] rounded-xl p-3 text-center">
          <p
            className="text-xl font-bold text-[#ffb800]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            4
          </p>
          <p className="text-[10px] text-[#8892a4] uppercase tracking-wider">Games</p>
        </div>
      </motion.div>

      {/* Events List */}
      <div className="space-y-4">
        {events.map((event, i) => {
          const badge = statusBadge[event.status];
          const isRsvpd = rsvpd.has(event.id);
          const Icon = event.icon;
          const fillPercent = (event.slots.taken / event.slots.total) * 100;

          return (
            <motion.div
              key={event.id}
              custom={i + 1}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className={`relative overflow-hidden rounded-2xl bg-[#0d1117] border transition-all ${
                event.featured
                  ? "border-[rgba(181,37,37,0.25)]"
                  : "border-[#1a2233]"
              }`}
            >
              {/* Featured accent */}
              {event.featured && (
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#B52525] to-transparent" />
              )}

              <div className="p-4">
                {/* Top row */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        event.featured
                          ? "bg-[rgba(181,37,37,0.1)]"
                          : "bg-[rgba(0,229,255,0.06)]"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={event.featured ? "text-[#B52525]" : "text-[#00e5ff]"}
                      />
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold text-[#e8ecf4]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {event.title}
                      </h3>
                      <p className="text-xs text-[#8892a4]">{event.game}</p>
                    </div>
                  </div>
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      color: badge.color,
                      backgroundColor: badge.bg,
                      border: `1px solid ${badge.border}`,
                    }}
                  >
                    {badge.text}
                  </span>
                </div>

                {/* Info row */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-3 text-xs text-[#8892a4]">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-[#5a6478]" />
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-[#5a6478]" />
                    {event.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={12} className="text-[#5a6478]" />
                    {event.format}
                  </span>
                </div>

                {/* Prize */}
                <div className="flex items-center gap-1.5 mb-3">
                  <Trophy size={12} className="text-[#ffb800]" />
                  <span className="text-xs font-semibold text-[#ffb800]">{event.prize}</span>
                </div>

                {/* Slots Progress */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#8892a4]">
                      {event.slots.taken}/{event.slots.total} registered
                    </span>
                    <span className="text-[#5a6478]">
                      {event.slots.total - event.slots.taken} slots left
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1a2233] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${fillPercent}%`,
                        backgroundColor:
                          fillPercent > 80
                            ? "#B52525"
                            : fillPercent > 50
                            ? "#ffb800"
                            : "#00e5ff",
                      }}
                    />
                  </div>
                </div>

                {/* RSVP Button */}
                <button
                  onClick={() => toggleRsvp(event.id)}
                  className={`w-full py-3 rounded-xl text-sm font-bold tracking-wide transition-all active:scale-[0.97] flex items-center justify-center gap-2 ${
                    isRsvpd
                      ? "bg-[rgba(0,255,136,0.1)] text-[#00ff88] border border-[rgba(0,255,136,0.2)]"
                      : event.featured
                      ? "bg-[#B52525] text-white hover:bg-[#c93030]"
                      : "bg-[#00e5ff] text-[#06080f] hover:bg-[#00ccee]"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {isRsvpd ? (
                    <>
                      <Check size={16} /> Registered
                    </>
                  ) : (
                    "Register Now"
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom note */}
      <motion.div
        custom={events.length + 1}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mt-5 text-center"
      >
        <p className="text-xs text-[#5a6478]">
          Gold Members get early access & exclusive tournaments
        </p>
      </motion.div>
    </div>
  );
}
