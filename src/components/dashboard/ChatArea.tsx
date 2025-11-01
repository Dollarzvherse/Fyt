"use client";

import { useEffect, useRef, useState } from "react";
import { Send, Image, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

type Message = {
  id: string;
  sender: "ai" | "user";
  text?: string;
  imageUrl?: string;
};

export default function ChatArea() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      sender: "ai",
      text: "Hi 👋 I’m Fyt — your AI stylist. Upload a clothing piece or describe your outfit, and I’ll style it for you.",
    },
  ]);
  const [input, setInput] = useState("");
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  const handleFile = (file?: File | null) => {
    if (!file) return setFilePreview(null);
    setFilePreview(URL.createObjectURL(file));
  };

  const send = () => {
    if (!input.trim() && !filePreview) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: input.trim() || undefined,
      imageUrl: filePreview || undefined,
    };

    setMessages((m) => [...m, userMsg]);
    setInput("");
    setFilePreview(null);

    setLoading(true);
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: "Nice — try pairing that with a clean neutral shoe and a simple outer layer. Want me to save this look?",
        },
      ]);
      setLoading(false);
    }, 900);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] || null);
  };

  return (
    <div
      className={`flex flex-col h-[calc(100vh-88px)] overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isDark
          ? "bg-[#0A090E] text-white border-white/10"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      {/* Chat Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:px-6 md:pt-6 md:pb-2 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className={`flex w-full ${
                m.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] md:max-w-[65%] break-words px-4 py-3 rounded-3xl shadow-sm ${
                  m.sender === "user"
                    ? isDark
                      ? "bg-gradient-to-br from-purple-600/80 to-purple-800/80 text-white rounded-br-none"
                      : "bg-purple-600 text-white rounded-br-none"
                    : isDark
                    ? "bg-white/5 text-white/90 border border-white/10 rounded-bl-none"
                    : "bg-gray-100 text-gray-900 border border-gray-200 rounded-bl-none"
                }`}
              >
                {m.text && (
                  <div className="text-sm leading-relaxed">{m.text}</div>
                )}
                {m.imageUrl && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={m.imageUrl}
                      alt="uploaded"
                      className="w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-white/70">
            <Loader2 className="animate-spin" size={18} />
            <span>Fyt is styling…</span>
          </div>
        )}
      </div>

      {/* Input bar */}
      <div
        className={`flex-shrink-0 z-20 border-t p-3 flex items-center gap-3 backdrop-blur-md transition-colors duration-300 ${
          isDark
            ? "border-white/10 bg-[rgba(255,255,255,0.04)]"
            : "border-gray-200 bg-white/80"
        }`}
      >
        {/* Upload Button */}
        <label className="relative">
          <input
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="hidden"
          />
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition cursor-pointer ${
              isDark ? "bg-white/10 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            <Image size={18} />
          </div>
        </label>

        {/* Input */}
        <div className="flex-1 relative">
        <textarea
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Type a message or upload..."
  rows={1}
  className={`w-full px-4 py-2 rounded-full outline-none border resize-none transition-all
    max-h-32 overflow-y-auto scrollbar-none  /* scroll appears only if content exceeds max-h */
    ${isDark 
      ? "bg-white/5 text-white placeholder:text-white/50 border-white/10 focus:ring-1 focus:ring-purple-500"
      : "bg-white text-gray-900 placeholder:text-gray-500 border-gray-300 focus:ring-1 focus:ring-purple-500"
    }`}
  onInput={(e) => {
    const target = e.target as HTMLTextAreaElement;
    target.style.height = "auto";               // reset height
    target.style.height = `${target.scrollHeight}px`; // expand to fit content
  }}
/>


       {filePreview && (
  <div className="mt-2 relative inline-block rounded-md overflow-hidden border border-white/10 w-20 h-20 sm:w-24 sm:h-24">
    <img
      src={filePreview}
      alt="preview"
      className="w-full h-full object-cover"
    />
    <button
      onClick={() => setFilePreview(null)}
      className="absolute top-1 right-1 bg-black/40 px-1 py-0.5 rounded text-[10px] text-white hover:bg-black/60 transition"
    >
      ✕
    </button>
  </div>
)}


        </div>

        {/* Send Button */}
        <button
          onClick={send}
          disabled={loading}
          className={`px-4 py-2 rounded-full transition ${
            isDark
              ? "bg-purple-600 text-white hover:bg-purple-700"
              : "bg-purple-600 text-white hover:bg-purple-700"
          } disabled:opacity-50`}
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
        </button>
      </div>
    </div>
  );
}
