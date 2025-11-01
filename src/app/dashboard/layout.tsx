"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import RightPanel from "@/components/dashboard/RightPanel";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useTheme } from "@/context/ThemeContext"; // ✅ import theme context

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showMobilePanel, setShowMobilePanel] = useState(false);
  const { theme } = useTheme(); // ✅ access theme ("light" | "dark")

  // Colors depend on theme
  const isDark = theme === "dark";
  const background = isDark
    ? "bg-gradient-to-b from-[#070709] to-[#0a0a0f] text-white"
    : "bg-white text-black";

  return (
    <div
      className={`flex h-screen relative overflow-hidden transition-colors duration-500 ${background}`}
    >
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* Main content */}
      <div className="flex-1 flex flex-col relative">
        <TopBar toggleSidebar={() => setSidebarOpen((p) => !p)} />

        <main
          className={`flex-1 transition-all duration-500 ease-in-out overflow-hidden ${
            showRightPanel ? "md:mr-[320px]" : "mr-0"
          }`}
        >
          <div className="w-full h-full px-3 sm:px-4 py-3 flex flex-col">
            {children}
          </div>
        </main>
      </div>

      {/* ---------- Desktop RightPanel ---------- */}
      <AnimatePresence>
        {showRightPanel && (
          <motion.div
            key="right-panel"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            className={`hidden md:flex fixed right-0 top-[68px] w-[320px] h-[calc(100vh-68px)] backdrop-blur-md border-l ${
              isDark
                ? "bg-[rgba(18,18,20,0.56)] border-white/10"
                : "bg-white border-black/10"
            }`}
          >
            <RightPanel
              onClose={() => setShowRightPanel(false)}
              desktopMaxHeight="calc(100vh - 68px - 16px)"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Show Suggestions Button ---------- */}
      {!showRightPanel && (
        <button
          onClick={() => setShowRightPanel(true)}
          className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md border text-sm absolute top-[78px] right-4 z-30 shadow-md backdrop-blur-sm transition ${
            isDark
              ? "bg-white/5 border-white/10 text-white/80 hover:bg-white/10"
              : "bg-black/5 border-black/10 text-black/80 hover:bg-black/10"
          }`}
        >
          <Sparkles size={16} />
          <span>Show Suggestions</span>
        </button>
      )}

      {/* ---------- Mobile Floating Button ---------- */}
      <button
        onClick={() => setShowMobilePanel(true)}
        className={`fixed bottom-5 right-5 md:hidden z-40 p-3 rounded-full border backdrop-blur-md transition shadow-lg ${
          isDark
            ? "bg-white/10 border-white/10 hover:bg-white/20 text-white"
            : "bg-black/10 border-black/10 hover:bg-black/20 text-black"
        }`}
      >
        <Sparkles size={22} />
      </button>

      {/* ---------- Mobile RightPanel Drawer ---------- */}
      <AnimatePresence>
        {showMobilePanel && (
          <motion.div
            key="mobile-drawer"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 z-50 md:hidden flex items-end"
          >
            <RightPanel
              onClose={() => setShowMobilePanel(false)}
              mobileMaxHeight="calc(100vh - 16px)"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
