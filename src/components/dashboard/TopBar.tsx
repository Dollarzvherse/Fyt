"use client";

import { useState, useEffect } from "react";
import { Search, Bell, User, Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function TopBar({ toggleSidebar }: { toggleSidebar: () => void }) {
  const [q, setQ] = useState("");
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [showNotifications, setShowNotifications] = useState(false);

  const [activeNotification, setActiveNotification] = useState<null | {
    title: string;
    message: string;
    time: string;
  }>(null);

  // 🔹 Close modal on ESC key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowNotifications(false);
        setActiveNotification(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {/* ---------- Header ---------- */}
      <header
        className={`w-full border-b px-4 sm:px-6 py-3 sticky top-0 z-40 backdrop-blur-xl transition-colors duration-500
        ${
          isDark
            ? "bg-[rgba(10,9,14,0.65)] border-white/10 shadow-[0_1px_12px_rgba(255,255,255,0.05)]"
            : "bg-white/70 border-black/10 shadow-[0_1px_8px_rgba(0,0,0,0.05)] text-black"
        }`}
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          {/* ---------- Left: Logo ---------- */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl overflow-hidden">
              <Image
                src="/LOGO.png"
                alt="Fyt logo"
                fill
                className={`object-contain transition duration-300 ${
                  isDark ? "invert brightness-0 saturate-0" : ""
                }`}
                priority
              />
            </div>
          </div>

          {/* ---------- Center: Search (Desktop) ---------- */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="relative w-full max-w-[380px]">
              <Search
                className={`absolute left-3 top-1/2 -translate-y-1/2 transition ${
                  isDark ? "text-white/50" : "text-black/50"
                }`}
                size={18}
              />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search wardrobe, outfits or chats..."
                className={`pl-10 pr-4 py-2 rounded-xl text-sm outline-none focus:ring-1 transition w-full
                  ${
                    isDark
                      ? "bg-white/5 text-white placeholder:text-white/60 focus:ring-white/20"
                      : "bg-black/5 text-black placeholder:text-black/50 focus:ring-black/10"
                  }`}
              />
            </div>
          </div>

          {/* ---------- Right: Actions ---------- */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* 🌙 / ☀️ Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-md transition ${
                isDark
                  ? "bg-white/5 hover:bg-white/10 text-white"
                  : "bg-black/5 hover:bg-black/10 text-black"
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* 🔔 Notifications + 👤 User (Desktop) */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-2 rounded-md transition ${
                  isDark ? "hover:bg-white/5 text-white" : "hover:bg-black/5 text-black"
                }`}
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition ${
                  isDark ? "bg-white/5" : "bg-black/5"
                }`}
              >
                <User size={18} />
                <div className="text-sm">
                  <div className="font-medium">You</div>
                  <div className={`text-xs ${isDark ? "text-white/60" : "text-black/60"}`}>
                    style@you.com
                  </div>
                </div>
              </div>
            </div>

            {/* 🍔 Hamburger (Mobile) */}
            <button
              onClick={toggleSidebar}
              className={`p-2 rounded-md transition md:hidden ${
                isDark ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
              }`}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ---------- Notifications Modal ---------- */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end items-start mt-16 px-4 sm:px-6"
          >
            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowNotifications(false)}
            ></div>

            {/* Modal */}
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`relative w-full max-w-sm rounded-2xl shadow-xl border p-4 sm:p-5 transition-all
                ${
                  isDark
                    ? "bg-[#14121a]/95 border-white/10 text-white"
                    : "bg-white border-black/10 text-black"
                }`}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">Notifications</h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className={`p-1 rounded-md ${isDark ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                >
                  <X size={16} />
                </button>
              </div>

              {/* Example notifications */}
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                <div
                  onClick={() =>
                    setActiveNotification({
                      title: "Your outfit suggestion is ready!",
                      message:
                        "Fyt AI has styled an outfit for your next outing. Tap 'Open Chat' to preview the look.",
                      time: "5 minutes ago",
                    })
                  }
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
                  }`}
                >
                  <p className="text-sm">Your outfit suggestion is ready! Tap to view.</p>
                  <span className={`text-xs ${isDark ? "text-white/50" : "text-black/50"}`}>
                    5 minutes ago
                  </span>
                </div>

                <div
                  onClick={() =>
                    setActiveNotification({
                      title: "New Style Inspiration",
                      message:
                        "Check out your latest AI style inspirations in the chat section.",
                      time: "2 hours ago",
                    })
                  }
                  className={`p-3 rounded-xl cursor-pointer transition ${
                    isDark ? "bg-white/5 hover:bg-white/10" : "bg-black/5 hover:bg-black/10"
                  }`}
                >
                  <p className="text-sm">You’ve got new style inspiration in “AI Chats”.</p>
                  <span className={`text-xs ${isDark ? "text-white/50" : "text-black/50"}`}>
                    2 hours ago
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Active Notification Preview ---------- */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setActiveNotification(null)}
            ></div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`relative w-[90%] max-w-md rounded-2xl shadow-2xl border p-5 transition-all
                ${
                  isDark
                    ? "bg-[#14121a]/95 border-white/10 text-white"
                    : "bg-white border-black/10 text-black"
                }`}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold">{activeNotification.title}</h3>
                <button
                  onClick={() => setActiveNotification(null)}
                  className={`p-1 rounded-md ${isDark ? "hover:bg-white/10" : "hover:bg-black/5"}`}
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-sm mb-3">{activeNotification.message}</p>
              <span
                className={`text-xs block mb-4 ${isDark ? "text-white/50" : "text-black/50"}`}
              >
                {activeNotification.time}
              </span>

              <button
                onClick={() => {
                  setActiveNotification(null);
                  // future: navigate to specific chat
                }}
                className="w-full py-2.5 bg-purple-600 text-white rounded-xl font-medium text-sm hover:bg-purple-500 transition"
              >
                Open Chat
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
