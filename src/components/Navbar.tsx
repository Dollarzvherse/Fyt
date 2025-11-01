"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // ✅ handle smooth scrolling with Lenis
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (!target) return;

    // @ts-ignore
    const lenis = window.lenis;

    if (lenis) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }

    setIsOpen(false);
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center space-x-2">
            <Image
              src="/logo.png"
              alt="Fyt Logo"
              width={45}
              height={45}
              className="object-contain invert brightness-150"
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center justify-center bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-6 py-2 space-x-8 ml-20">
          <button
            onClick={() => handleScrollTo("#about")}
            className="text-gray-300 hover:text-white transition cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => handleScrollTo("#features")}
            className="text-gray-300 hover:text-white transition cursor-pointer"
          >
            Features
          </button>
          <button
            onClick={() => handleScrollTo("#pricing")}
            className="text-gray-300 hover:text-white transition cursor-pointer"
          >
            Pricing
          </button>
        </div>

        {/* Desktop Right Section */}
<div className="hidden md:flex items-center space-x-4">
  <Link
    href="/login"
    className="text-gray-300 hover:text-white transition font-medium"
  >
    Log in
  </Link>
  <Link
    href="/signup"
    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-5 py-2.5 rounded-full font-medium shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:shadow-[0_0_25px_rgba(192,132,252,0.7)] transition duration-300"
  >
    Try Fyt
  </Link>
</div>

        {/* Hamburger */}
        <div
          className="md:hidden flex flex-col justify-between w-7 h-6 cursor-pointer relative z-[60]"
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.span
            className="block h-[2px] w-full bg-white rounded-full"
            animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block h-[2px] w-full bg-white rounded-full"
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block h-[2px] w-full bg-white rounded-full"
            animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Sliding Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-64 bg-[#0b0b0b]/95 border-l border-white/10 z-50 flex flex-col items-center justify-start pt-28 space-y-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 90, damping: 15 }}
            >
              <button
                onClick={() => handleScrollTo("#about")}
                className="text-gray-300 hover:text-white text-lg"
              >
                About
              </button>
              <button
                onClick={() => handleScrollTo("#features")}
                className="text-gray-300 hover:text-white text-lg"
              >
                Features
              </button>
              <button
                onClick={() => handleScrollTo("#pricing")}
                className="text-gray-300 hover:text-white text-lg"
              >
                Pricing
              </button>
              <button className="text-gray-300 hover:text-white text-lg">
                Log in
              </button>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-[0_0_10px_rgba(168,85,247,0.6)] transition">
                Try Fyt
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
