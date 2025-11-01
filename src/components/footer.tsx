"use client";

import Link from "next/link";
import { FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[#070707] text-gray-400 px-6 md:px-20 py-20 overflow-hidden">
      {/* Background FYT text like Pxxl */}
      <h1 className="absolute inset-0 flex items-center justify-center text-[14rem] md:text-[28rem] font-extrabold text-white/3 select-none pointer-events-none tracking-tighter">
        FYT
      </h1>

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70" />

      {/* Content */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">Fyt</h2>
          <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
            Fyt helps you style smarter. Upload or describe your clothes and get AI-powered outfit ideas that match your vibe — effortlessly.
          </p>

          <div className="flex space-x-4 mt-6">
            <Link href="#" className="hover:text-white text-lg transition"><FaTwitter /></Link>
            <Link href="#" className="hover:text-white text-lg transition"><FaInstagram /></Link>
            <Link href="#" className="hover:text-white text-lg transition"><FaTiktok /></Link>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-medium text-lg mb-3">Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#features" className="hover:text-white transition">Features</a></li>
                        <li><a href="#about" className="hover:text-white transition">About Us</a></li>

          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-medium text-lg mb-3">Support</h3>
          <ul className="space-y-2">
            <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms of Service</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="relative z-10 mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>© {new Date().getFullYear()} Fyt. All rights reserved.</p>
        <p className="mt-3 md:mt-0 text-xs md:text-sm text-white/70 backdrop-blur-sm bg-white/5 px-3 py-1 rounded-full shadow-sm">
  Designed  by{" "}
  <span className="font-semibold text-white">Dollarz</span>
</p>

      </div>
    </footer>
  );
}
