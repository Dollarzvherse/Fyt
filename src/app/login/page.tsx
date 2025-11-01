"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { signIn } from "next-auth/react";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await res.json();

      if (!res.ok) {
        setLoading(false);
        return toast.error(data.message || "Invalid email or password", {
          description: "Please check your credentials and try again.",
        });
      }

      const meRes = await fetch("/api/me", { credentials: "include" });
      const meData = await meRes.json();
      setLoading(false);

      if (meData.loggedIn) {
        toast.success("Welcome back 👋", {
          description: "Redirecting to your dashboard...",
        });
        setTimeout(() => (window.location.href = "/"), 2000);
      } else {
        toast.warning("Session not created", {
          description: "Please log in again.",
        });
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      toast.error("Something went wrong", {
        description: "Try again in a few seconds.",
      });
    }
  };
  const handleGoogleLogin = async () => {
    await signIn("google", { callbackUrl: "/dashboard" }); // redirects to homepage after login
  };


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b0b0f] via-[#111] to-[#090909] text-white px-6 py-6 md:py-24"
    >
      <div className="w-full max-w-sm md:max-w-lg lg:max-w-xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.05)] p-6 md:p-10 space-y-4 md:space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-xs md:text-sm">
            Login to your Fyt account
          </p>
        </div>

        {/* Social Auth */}
        <div className="space-y-3">
           <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 bg-white text-black py-2.5 rounded-xl font-medium hover:bg-white/90 transition-all"
        >
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>
          <button className="w-full flex items-center justify-center gap-2 bg-black text-white py-2.5 rounded-xl font-medium hover:bg-black/80 transition-all">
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
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 mt-1 text-sm placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-all"
              required
            />
          </div>

          <div className="flex justify-end text-sm mt-1">
            <a href="/forgot-password" className="text-pink-500 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
            } bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]`}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-400">
          Don’t have an account?{" "}
          <a href="/signup" className="text-pink-500 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </motion.div>
  );
}
