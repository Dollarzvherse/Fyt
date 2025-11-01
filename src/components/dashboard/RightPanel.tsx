"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext"; // 👈 import theme context

const sampleOutfits = [
  {
    title: "Casual Weekend",
    desc: "White hoodie • Distressed jeans • White sneakers",
    colors: ["#FFFFFF", "#0F172A", "#B7B7B7"],
  },
  {
    title: "Minimal Chic",
    desc: "Beige trench • Black turtleneck • Chelsea boots",
    colors: ["#E6E0D4", "#0B0B0F", "#9B9BFF"],
  },
];

type Props = {
  onClose?: () => void;
};

export default function RightPanel({ onClose }: Props) {
  const { theme } = useTheme(); // 👈 get current theme

  // 🌗 Set theme-based styles
  const isDark = theme === "dark";
 const bg = isDark
  ? "bg-[rgba(18,18,20,0.56)]"
  : "bg-white"; // ✅ pure white
  const border = isDark ? "border-white/6" : "border-black/10";
  const textMain = isDark ? "text-white/90" : "text-black/90";
  const textSub = isDark ? "text-white/60" : "text-black/60";
 const cardBg = isDark
  ? "bg-[rgba(255,255,255,0.02)]"
  : "bg-[rgba(0,0,0,0.02)]"; // very subtle gray for cards
  return (
    <>
      {/* ---------- Desktop ---------- */}
      <aside
        className={`hidden xl:flex w-full flex-col ${bg} backdrop-blur-md border-l ${border} p-4 transition-colors duration-300`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-semibold ${textMain}`}>
            Outfit Suggestions
          </h3>
          <button
            onClick={onClose}
            className={`p-2 rounded-md hover:bg-white/10 transition ${
              isDark ? "bg-white/5" : "bg-black/5"
            }`}
          >
            <X size={16} />
          </button>
        </div>

        {/* SCROLLABLE AREA */}
        <div
          className="flex-1 overflow-y-auto space-y-4 pr-1"
          style={{ maxHeight: "calc(100vh - 80px)" }}
        >
          {sampleOutfits.map((o, i) => (
            <div
              key={i}
              className={`${cardBg} p-3 rounded-xl border ${border} transition-colors duration-300`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className={`font-medium ${textMain}`}>{o.title}</p>
                  <p className={`text-xs ${textSub}`}>{o.desc}</p>
                </div>
                <div className="flex gap-2">
                  {o.colors.map((c) => (
                    <div
                      key={c}
                      className="w-6 h-6 rounded-sm border border-white/8"
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <button
                  className={`flex-1 py-2 rounded-md border text-sm transition ${
                    isDark
                      ? "bg-transparent border-white/6 text-white/90 hover:bg-white/4"
                      : "bg-transparent border-black/10 text-black/90 hover:bg-black/5"
                  }`}
                >
                  View
                </button>
                <button
                  className={`py-2 px-3 rounded-md text-sm font-medium transition ${
                    isDark
                      ? "bg-white/6 text-black hover:opacity-95"
                      : "bg-black/10 text-black hover:bg-black/20"
                  }`}
                >
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ---------- Mobile Drawer ---------- */}
      <AnimatePresence>
        <motion.div
          key="mobile-drawer"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="xl:hidden fixed inset-0 z-50 flex items-end"
        >
          <div
            className={`w-full mx-4 mb-4 ${bg} backdrop-blur-md rounded-t-2xl border ${border} p-4 shadow-lg max-h-[90vh] flex flex-col transition-colors duration-300`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`flex items-center gap-2 ${textMain}`}>
                <Sparkles size={18} />
                <h4 className="font-semibold">Outfit Suggestions</h4>
              </div>
              <button
                onClick={onClose}
                className={`p-2 rounded-md transition ${
                  isDark ? "bg-white/5 hover:bg-white/6" : "bg-black/5 hover:bg-black/10"
                }`}
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3">
              {sampleOutfits.map((o, i) => (
                <div
                  key={i}
                  className={`${cardBg} p-3 rounded-xl border ${border} transition-colors duration-300`}
                >
                  <p className={`font-medium mb-1 ${textMain}`}>{o.title}</p>
                  <p className={`text-xs mb-2 ${textSub}`}>{o.desc}</p>
                  <div className="flex gap-2">
                    {o.colors.map((c) => (
                      <div
                        key={c}
                        className="w-5 h-5 rounded-sm border border-white/8"
                        style={{ background: c }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
