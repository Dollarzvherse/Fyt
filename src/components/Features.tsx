"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    title: "AI Style Recognition",
    desc: "Fyt analyzes your clothing, textures, and vibe to understand your unique style — powered by deep AI fashion intelligence.",
    icon: "/camera.png", // placeholder, replace with 3D icon
  },
  {
    title: "Outfit Generator",
    desc: "Upload your clothes or describe them, and Fyt instantly combines them into stunning, wearable outfit ideas.",
    icon: "/speaker.png", // placeholder, replace with 3D icon
  },
  {
    title: "Virtual Wardrobe",
    desc: "Digitize your wardrobe with ease. Mix and match your actual pieces in a beautiful digital space.",
    icon: "/wardrobe.png", // placeholder, replace with 3D icon
  },
  {
    title: "Smart Recommendations",
    desc: "Get real-time outfit suggestions that adapt to weather, events, and your personal preferences.",
    icon: "/bulb.png", // placeholder, replace with 3D icon
  },
  {
    title: "Adaptive Learning",
    desc: "Fyt gets smarter the more you use it — learning your preferences and refining its recommendations.",
    icon: "/2149627926-removebg-preview.png", // placeholder, replace with 3D icon
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-black text-white py-20 px-6 md:px-16 overflow-hidden"
    >
      {/* Subtle glowing gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-pink-500 text-sm font-semibold tracking-widest uppercase"
        >
          Powerful Features
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold mt-3"
        >
          Style Smarter with{" "}
          <span className="text-purple-400">AI Precision</span>
        </motion.h3>
      </div>

      {/* Features grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-8 text-center hover:border-pink-500/40 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition"
          >
            <div className="flex justify-center mb-6">
              {/* 3D icon placeholder */}
              <div className="relative w-25 h-25">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  fill
                  className="object-contain drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]"
                />
              </div>
            </div>

            <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
