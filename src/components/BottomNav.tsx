"use client";

import { Home, CalendarCheck, CreditCard, Monitor, Trophy } from "lucide-react";

export type Tab = "home" | "book" | "pricing" | "stations" | "events";

const tabs: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "book", label: "Book", icon: CalendarCheck },
  { id: "pricing", label: "Pricing", icon: CreditCard },
  { id: "stations", label: "Stations", icon: Monitor },
  { id: "events", label: "Events", icon: Trophy },
];

export default function BottomNav({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (tab: Tab) => void;
}) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#080c16]/95 backdrop-blur-xl border-t border-[#1a2233]">
      <div className="safe-bottom flex items-center justify-around max-w-lg mx-auto px-2 pt-2 pb-1">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                isActive ? "text-[#00e5ff]" : "text-[#5a6478]"
              }`}
            >
              {isActive && (
                <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#00e5ff] rounded-full shadow-[0_0_8px_rgba(0,229,255,0.6)]" />
              )}
              <Icon
                size={22}
                strokeWidth={isActive ? 2.2 : 1.5}
                className={`transition-all duration-200 ${
                  isActive ? "drop-shadow-[0_0_6px_rgba(0,229,255,0.5)]" : ""
                }`}
              />
              <span
                className={`text-[10px] font-medium tracking-wide transition-all duration-200 ${
                  isActive ? "font-semibold" : ""
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
