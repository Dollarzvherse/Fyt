"use client";

import { useState } from "react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email.");

    try {
      setLoading(true);
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        return toast.error("Failed to send reset link", {
          description: data.message || "Please check your email and try again.",
        });
      }

      toast.success("Reset link sent! 📩", {
        description: "Check your inbox to continue.",
      });
    } catch (err) {
      console.error("Forgot password error:", err);
      toast.error("Something went wrong", {
        description: "Please try again in a few seconds.",
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b0b0f] via-[#111] to-[#090909] text-white px-6 pt-24 pb-12">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.05)] p-10 space-y-6">
        <h1 className="text-2xl font-bold text-center">Forgot Password</h1>
        <p className="text-gray-400 text-center text-sm">
          Enter your email, and we’ll send you a password reset link.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 py-3 rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}
