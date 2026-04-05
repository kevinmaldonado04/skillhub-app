"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BottomNav, { type Tab } from "../components/BottomNav";
import HomeScreen from "../components/screens/HomeScreen";
import BookScreen from "../components/screens/BookScreen";
import PricingScreen from "../components/screens/PricingScreen";
import StationsScreen from "../components/screens/StationsScreen";
import EventsScreen from "../components/screens/EventsScreen";

const screens: Record<Tab, React.ComponentType<{ onNavigate: (tab: Tab) => void }>> = {
  home: HomeScreen,
  book: BookScreen as React.ComponentType<{ onNavigate: (tab: Tab) => void }>,
  pricing: PricingScreen as React.ComponentType<{ onNavigate: (tab: Tab) => void }>,
  stations: StationsScreen as React.ComponentType<{ onNavigate: (tab: Tab) => void }>,
  events: EventsScreen as React.ComponentType<{ onNavigate: (tab: Tab) => void }>,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const Screen = screens[activeTab];

  return (
    <main className="min-h-[100dvh] bg-[#06080f]">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          <Screen onNavigate={setActiveTab} />
        </motion.div>
      </AnimatePresence>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </main>
  );
}
