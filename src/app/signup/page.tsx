"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "sonner"; // ✅ Sonner import
import { signIn } from "next-auth/react";


export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords don’t match", {
        description: "Please make sure both passwords are identical.",
      });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        toast.error("Signup Failed", {
          description: data.message || "Please check your input and try again.",
        });
      } else {
        toast.success("Welcome to Fyt 👋", {
          description: "Your account has been created successfully!",
        });
        setTimeout(() => (window.location.href = "/"), 2000);
      }
    } catch (err) {
      setLoading(false);
      toast.error("Something went wrong", {
        description: "Please check your connection or try again later.",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b0b0f] via-[#111] to-[#090909] text-white px-6 pt-24 pb-12"
    >
      <div className="w-full max-w-[400px] sm:max-w-[450px] md:max-w-md lg:max-w-lg xl:max-w-xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.05)] p-6 md:p-10 space-y-4 md:space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            Create your Fyt Account
          </h1>
          <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
            Sign up to unlock personalized outfit styling powered by AI — it’s fast and free.
          </p>
        </div>

        {/* Social Auth */}
        <div className="space-y-3">
          <button
  onClick={() => signIn("google", { callbackUrl: "/" })}
  className="w-full flex items-center justify-center gap-2 bg-white text-black py-2.5 rounded-xl font-medium hover:bg-white/90 transition-all shadow-sm hover:shadow-md"
>
  <FcGoogle className="text-xl" /> Continue with Google
</button>

          <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-2.5 rounded-xl font-medium hover:bg-black/80 transition-all shadow-sm hover:shadow-md">
            <FaApple className="text-xl" />
            Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="relative text-center text-gray-500 text-sm">
          <span className="bg-[#0b0b0f] px-3 relative z-10">or</span>
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-white/10" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-sm text-gray-300">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
          </div>

          <div className="relative">
            <label className="text-sm text-gray-300">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-xs text-gray-400 hover:text-pink-500 transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="relative">
            <label className="text-sm text-gray-300">Confirm Password</label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-9 text-xs text-gray-400 hover:text-pink-500 transition"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-lg font-medium hover:opacity-90 transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </motion.button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <a href="/login" className="text-pink-500 hover:underline">
            Log in
          </a>
        </p>
      </div>
    </motion.div>
  );
}
