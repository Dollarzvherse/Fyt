"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col justify-center items-center text-center min-h-screen overflow-hidden bg-black text-white">
      {/* Glow Sphere Background Image */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <Image
          src="/6541379_1597.svg" // 👈 put your image path here
          alt="Glowing Sphere"
          width={600}
          height={600}
          className="object-contain opacity-80 animate-pulse"
          priority
        />
      </div>

      {/* Hero Text */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-6xl font-bold leading-tight z-10"
      >
        Style Smarter with{" "}
        <span className="text-pink-500">AI-Powered Fashion</span>
      </motion.h1>

      {/* Search / Input */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-10 relative z-10 w-[90%] max-w-md"
      >

         {/* Wrap the input in a div so the whole thing is clickable */}
  <div
    onClick={() => (window.location.href = "/signup")} // or trigger a popup
    className="relative cursor-pointer"
  >
        <input
          type="text"
          placeholder="Describe your outfit or upload a picture..."
          className="w-full px-5 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/10 placeholder-gray-400 text-white focus:outline-none"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-2 cursor-pointer hover:opacity-90 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="white"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 3a7.5 7.5 0 006.15 13.65z"
            />
          </svg>
          </div>
        </div>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-6 text-gray-400 text-sm md:text-base z-10"
      >
        Upload or describe your clothes — Fyt’s AI will style, match, and perfect your outfit in seconds.
      </motion.p>
    </section>
  );
}
