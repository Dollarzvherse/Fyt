"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  MessageSquare,
  Shirt,
  Sparkles,
  Heart,
  Settings,
  X,
  Search,
  Sun,
  Moon,
  Bell,
  User,
} from "lucide-react";
import clsx from "clsx";
import { useTheme } from "@/context/ThemeContext"; // ✅ import theme hook

const navItems = [
  { name: "Home", icon: Home, href: "/dashboard" },
  { name: "Stylist Chat", icon: MessageSquare, href: "/dashboard" },
  { name: "My Wardrobe", icon: Shirt, href: "/dashboard/wardrobe" },
  { name: "Style Generator", icon: Sparkles, href: "/dashboard/generator" },
  { name: "Saved Outfits", icon: Heart, href: "/dashboard/saved" },
  { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function Sidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme(); // ✅ use new context correctly
  const darkMode = theme === "dark"; // ✅ derived boolean for convenience
  const [plan, setPlan] = useState<"free" | "style+" | "pro">("free");
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeNotification, setActiveNotification] = useState<number | null>(null);
 // Sample notifications
  const notifications = [
    { id: 1, text: "✨ Your outfit ‘Urban Fit’ is ready!", time: "2m ago" },
    { id: 2, text: "🧥 New item added to your wardrobe", time: "10m ago" },
    { id: 3, text: "💬 FytBot sent a new message", time: "1h ago" },
  ];

  const planDetails = {
    free: { name: "Free Plan", limit: "10 outfits / month", upgrade: true },
    "style+": { name: "Style+ Plan", limit: "30 outfits / month", upgrade: true },
    pro: { name: "Pro Plan", limit: "Unlimited outfits", upgrade: false },
  }[plan];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* ─── Overlay (Mobile only) ───────────────────────────── */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40 lg:hidden"
        />
      )}

      {/* ─── Mobile Sidebar ───────────────────────────── */}
      <aside
        className={clsx(
          "fixed top-0 bottom-0 left-0 z-50 w-72 backdrop-blur-lg border-r p-5 flex flex-col transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:hidden",
          darkMode
            ? "bg-[rgba(15,15,20,0.96)] border-white/10 text-white"
            : "bg-white border-black/10 text-black"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-md ${
                darkMode ? "bg-purple-600 text-white" : "bg-purple-500 text-white"
              }`}
            >
              FY
            </div>
            <div>
              <h3 className="text-lg font-semibold">Fyt</h3>
              <p className={darkMode ? "text-xs text-white/60" : "text-xs text-black/60"}>
                AI Stylist
              </p>
            </div>
          </div>

          <button
            onClick={() => setOpen(false)}
            className={clsx(
              "p-2 rounded-md transition",
              darkMode ? "hover:bg-white/10" : "hover:bg-black/10"
            )}
          >
            <X size={18} />
          </button>
        </div>

        {/* ─── Mobile TopBar ───────────────────────────── */}
        <div className="flex items-center gap-2 mb-5">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={clsx(
              "p-2 rounded-md transition",
              darkMode ? "bg-white/10 hover:bg-white/20" : "bg-black/10 hover:bg-black/20"
            )}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notification */}
          {/* Notification Button */}
<button
  onClick={() => setShowNotifications(true)}
  className={clsx(
    "p-2 rounded-md transition relative",
    darkMode ? "bg-white/10 hover:bg-white/20" : "bg-black/10 hover:bg-black/20"
  )}
>
  <Bell size={18} />
  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
</button>

{/* ─── Mobile Notifications Popup ───────────────────────────── */}
<AnimatePresence>
  {showNotifications && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center lg:hidden"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowNotifications(false)}
      ></div>

      {/* Popup Content */}
     <motion.div
  initial={{ y: "100%" }}
  animate={{ y: 0 }}
  exit={{ y: "100%" }}
  transition={{ duration: 0.3, ease: "easeOut" }}
  drag="y"
  dragConstraints={{ top: 0, bottom: 0 }}
  dragElastic={0.2}
  onDragEnd={(_, info) => {
    if (info.offset.y > 100) setShowNotifications(false);
  }}
  className={clsx(
    "relative w-full max-w-md mx-auto rounded-t-2xl p-5 pb-8 shadow-xl z-[70] touch-none",
    darkMode
      ? "bg-[rgba(20,18,26,0.95)] text-white border-t border-white/10"
      : "bg-white text-black border-t border-black/10"
  )}
>

        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Notifications</h3>
          <button
            onClick={() => setShowNotifications(false)}
            className={clsx(
              "p-2 rounded-md transition",
              darkMode ? "hover:bg-white/10" : "hover:bg-black/10"
            )}
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto">
          {[
            { id: 1, text: "✨ Your outfit ‘Urban Fit’ is ready!", time: "2m ago" },
            { id: 2, text: "🧥 New item added to your wardrobe", time: "10m ago" },
            { id: 3, text: "💬 FytBot sent a new message", time: "1h ago" },
          ].map((note) => (
            <div
              key={note.id}
              className={clsx(
                "rounded-xl p-3 text-sm border transition cursor-pointer",
                darkMode
                  ? "bg-white/5 hover:bg-white/10 border-white/10"
                  : "bg-black/5 hover:bg-black/10 border-black/10"
              )}
            >
              <p>{note.text}</p>
              <span
                className={clsx(
                  "text-xs block mt-1",
                  darkMode ? "text-white/50" : "text-black/50"
                )}
              >
                {note.time}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


          {/* Profile */}
          <div
            className={clsx(
              "flex items-center gap-2 px-3 py-1.5 rounded-full flex-1 justify-between",
              darkMode ? "bg-white/10" : "bg-black/10"
            )}
          >
            <div className="flex items-center gap-2">
              <User size={18} />
              <div className="text-sm">
                <div className="font-medium">You</div>
                <div
                  className={darkMode ? "text-xs text-white/60" : "text-xs text-black/60"}
                >
                  style@you.com
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Search (mobile) ───────────────────────────── */}
        <div className="mb-6">
          <div className="relative w-full">
            <Search
              className={clsx(
                "absolute left-3 top-1/2 -translate-y-1/2",
                darkMode ? "text-white/50" : "text-black/50"
              )}
              size={18}
            />
            <input
              placeholder="Search wardrobe, outfits or chats..."
              className={clsx(
                "pl-10 pr-4 py-2 rounded-xl text-sm outline-none focus:ring-1 transition w-full",
                darkMode
                  ? "bg-white/5 text-white placeholder:text-white/60 focus:ring-white/20"
                  : "bg-black/5 text-black placeholder:text-black/50 focus:ring-black/10"
              )}
            />
          </div>
        </div>

        {/* ─── Nav Links ───────────────────────────── */}
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition",
                  active
                    ? "bg-purple-600/20 border border-purple-500/30"
                    : darkMode
                    ? "hover:bg-white/5"
                    : "hover:bg-black/5",
                  darkMode
                    ? active
                      ? "text-white"
                      : "text-white/80"
                    : active
                    ? "text-black"
                    : "text-black/80"
                )}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* ─── Plan Section ───────────────────────────── */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <button
            className={clsx(
              "w-full py-2 rounded-md font-medium transition",
              darkMode
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/10 text-black hover:bg-black/20"
            )}
          >
            + New Chat
          </button>

          <div
            className={clsx(
              "mt-4 text-xs space-y-1",
              darkMode ? "text-white/60" : "text-black/60"
            )}
          >
            <p className="font-medium">{planDetails.name}</p>
            <p>{planDetails.limit}</p>
            {planDetails.upgrade && (
              <button
                onClick={() => setPlan(plan === "free" ? "style+" : "pro")}
                className="mt-2 w-full py-1.5 rounded-md text-xs font-medium bg-purple-600/80 hover:bg-purple-700 transition text-white"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* ─── Desktop Sidebar ───────────────────────────── */}
      <aside
        className={clsx(
          "hidden lg:flex flex-col w-64 xl:w-72 p-5 border-r h-screen sticky top-0 backdrop-blur-md",
          darkMode
            ? "bg-[rgba(15,15,20,0.85)] border-white/10 text-white"
            : "bg-white border-black/10 text-black"
        )}
      >
        <div className="flex items-center gap-3 mb-8">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-md ${
              darkMode ? "bg-purple-600 text-white" : "bg-purple-500 text-white"
            }`}
          >
            FY
          </div>
          <div>
            <h3 className="text-lg font-semibold">Fyt</h3>
            <p className={darkMode ? "text-xs text-white/60" : "text-xs text-black/60"}>
              AI Stylist
            </p>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition",
                  active
                    ? "bg-purple-600/20 border border-purple-500/30"
                    : darkMode
                    ? "hover:bg-white/5"
                    : "hover:bg-black/5",
                  darkMode
                    ? active
                      ? "text-white"
                      : "text-white/80"
                    : active
                    ? "text-black"
                    : "text-black/80"
                )}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-6">
          <button
            className={clsx(
              "w-full py-2 rounded-md font-medium transition",
              darkMode
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/10 text-black hover:bg-black/20"
            )}
          >
            + New Chat
          </button>

          <div
            className={clsx(
              "mt-4 text-xs space-y-1",
              darkMode ? "text-white/60" : "text-black/60"
            )}
          >
            <p className="font-medium">{planDetails.name}</p>
            <p>{planDetails.limit}</p>
            {planDetails.upgrade && (
              <button
                onClick={() => setPlan(plan === "free" ? "style+" : "pro")}
                className="mt-2 w-full py-1.5 rounded-md text-xs font-medium bg-purple-600/80 hover:bg-purple-700 transition text-white"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>
      </aside>
       <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowNotifications(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100) setShowNotifications(false);
              }}
              className={clsx(
                "relative w-full max-w-md mx-auto rounded-t-2xl p-5 pb-8 shadow-xl z-[70] touch-none",
                darkMode
                  ? "bg-[rgba(20,18,26,0.95)] text-white border-t border-white/10"
                  : "bg-white text-black border-t border-black/10"
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Notifications</h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className={clsx("p-2 rounded-md transition", darkMode ? "hover:bg-white/10" : "hover:bg-black/10")}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                {notifications.map((note) => (
                  <div
                    key={note.id}
                    className={clsx(
                      "rounded-xl p-3 text-sm border transition cursor-pointer",
                      darkMode ? "bg-white/5 hover:bg-white/10 border-white/10" : "bg-black/5 hover:bg-black/10 border-black/10",
                      activeNotification === note.id ? "ring-2 ring-purple-500" : ""
                    )}
                    onClick={() => setActiveNotification(note.id)}
                  >
                    <p>{note.text}</p>
                    <span className={clsx("text-xs block mt-1", darkMode ? "text-white/50" : "text-black/50")}>
                      {note.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Chat Preview Placeholder */}
              {activeNotification && (
                <div className="mt-4 p-3 rounded-xl border-t border-white/20 text-sm">
                  <p>💬 This is a preview of your chat related to the notification #{activeNotification}.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
