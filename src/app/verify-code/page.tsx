"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function VerifyCode() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputs = useRef<HTMLInputElement[]>([]);
  const router = useRouter();

  // ✅ safely get email stored during "forgot password"
  const email =
    typeof window !== "undefined" ? localStorage.getItem("resetEmail") : null;

  // ==========================
  // 🔢 Handle input changes
  // ==========================
  const handleChange = async (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return; // only allow digits

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // move to next input automatically
    if (value && index < 5) inputs.current[index + 1]?.focus();

    // when all 6 digits entered
    if (newCode.every((digit) => digit !== "")) {
      const finalCode = newCode.join("");
      verifyCode(finalCode);
    }
  };

  // ==========================
  // ✅ Verify code with API
  // ==========================
  const verifyCode = async (finalCode: string) => {
    if (!email) {
      setError("Email not found. Please restart the process.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: finalCode }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ Verified — proceed
        router.push("/reset-password");
      } else {
        // ❌ Invalid or expired code
        setError(data.message || "Invalid or expired code");
        setCode(["", "", "", "", "", ""]);
        inputs.current[0]?.focus();
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // ⌫ Handle Backspace
  // ==========================
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  // ==========================
  // 🔁 Placeholder for Resend
  // ==========================
  const handleResend = async () => {
    if (!email) return;
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setError("A new code has been sent to your email.");
      } else {
        setError(data.message || "Could not resend code.");
      }
    } catch {
      setError("Something went wrong while resending.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b0b0f] via-[#111] to-[#090909] text-white px-6 pt-24 pb-12">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-10 text-center space-y-6 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
        <h1 className="text-2xl font-bold">Verify Code</h1>
        <p className="text-gray-400 text-sm">
          Enter the 6-digit code we sent to your email.
        </p>

        <div className="flex justify-between gap-2 mt-4">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el!)}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              disabled={loading}
              className="w-12 h-12 text-center text-xl font-semibold rounded-lg bg-white/10 border border-white/20 focus:border-pink-500 outline-none transition-all"
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        {loading && (
          <p className="text-pink-400 text-sm animate-pulse">Verifying...</p>
        )}

        <p className="text-sm text-gray-400 mt-4">
          Didn’t get a code?{" "}
          <button
            onClick={handleResend}
            disabled={loading}
            className="text-pink-500 hover:underline disabled:opacity-50"
          >
            Resend
          </button>
        </p>
      </div>
    </div>
  );
}
