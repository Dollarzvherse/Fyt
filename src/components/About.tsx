"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section className="relative bg-black text-white py-24 px-6 md:px-16 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-20 relative z-10">
        {/* Left side stacked images */}
        <div className="relative flex-1 flex justify-center">
          <div className="relative w-[280px] h-[380px] md:w-[340px] md:h-[460px]">
            <div className="absolute top-0 left-0 w-full h-full transform-gpu rotate-[-15deg] will-change-transform">
              <Image
                src="/chyntia-juls-HlVjI5WmoQY-unsplash (1).jpg"
                alt="Model 1"
                fill
                priority
                className="object-cover rounded-2xl border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              />
            </div>
         
            <div className="absolute top-9 left-9 w-full h-full transform rotate-[10deg]">
              <Image
                src="/medium-shot-unknown-woman-posing.jpg"
                alt="Model 4"
                fill
                className="object-cover rounded-2xl border border-white/10 shadow-[0_0_60px_rgba(255,255,255,0.25)]"
              />
            </div>
            <div className="absolute top-12 left-12 w-full h-full transform rotate-[15deg]">
              <Image
                src="/chyntia-juls-HlVjI5WmoQY-unsplash (1).jpg"
                alt="Model 5"
                fill
                className="object-cover rounded-2xl border border-white/10 shadow-[0_0_70px_rgba(255,255,255,0.3)]"
              />
            </div>
          </div>
        </div>

        {/* Right side text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          
          className="flex-1 text-center md:text-left space-y-6"
        >
          <h2 className="text-pink-500 text-sm font-semibold tracking-widest uppercase">
            About Fyt
          </h2>

          <h3 className="text-3xl md:text-4xl font-bold leading-tight">
            AI Styling That Understands{" "}
            <span className="text-purple-400">You</span>
          </h3>

          <p className="text-gray-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Fyt isn’t just another outfit generator — it’s your &quot;Personal AI
            stylist&quot;. Upload what you own, describe your mood, and Fyt curates
            fresh outfit ideas that truly match your personality.
          </p>

          <p className="text-gray-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
            Powered by advanced vision AI, Fyt learns your wardrobe patterns,
            color preferences, and fit styles — evolving with every outfit you
            build. Whether you’re going for <span className="text-pink-400">bold</span>,
            <span className="text-purple-400"> minimalist</span>, or
            <span className="text-blue-400"> creative</span> aesthetics, Fyt adapts to you.
          </p>

          <p className="text-sm text-gray-500">
          From your wardrobe to your next look — powered by smart styling intelligence.
          </p>

          {/* <button className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 transition font-medium">
            Learn More
          </button> */}
        </motion.div>
      </div>
    </section>
  );
}
