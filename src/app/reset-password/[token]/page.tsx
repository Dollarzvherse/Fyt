"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function ResetPasswordPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = React.use(params);
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirm) return toast.error("Please fill all fields");
    if (password !== confirm) return toast.error("Passwords do not match");

    try {
      setLoading(true);
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        return toast.error(data.message || "Failed to reset password");
      }

      toast.success("Password reset successful 🎉");
      setTimeout(() => router.push("/login"), 2000);
    } catch (err) {
      setLoading(false);
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden text-white">
      {/* subtle gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 via-transparent to-purple-800/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md p-8 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(255,255,255,0.03)]"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          <span className="bg-gradient-to-r from-green-400 via-white to-green-500 bg-clip-text text-transparent">
            Reset Your Password
          </span>
        </h1>

        <p className="text-sm text-gray-400 text-center mb-8">
          Enter your new password below to secure your Fyt account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm text-gray-300">New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-green-500 text-white placeholder-gray-500"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full mt-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 text-white placeholder-gray-500"
              placeholder="Confirm password"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className={`w-full mt-4 py-3 rounded-xl font-medium text-white transition-all bg-gradient-to-r from-green-500 to-purple-500 shadow-[0_0_25px_rgba(168,85,247,0.2)] ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:opacity-90"
            }`}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
