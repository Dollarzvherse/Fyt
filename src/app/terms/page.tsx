"use client";

import {
  FileText,
  User,
  Upload,
  Wand2,
  Lock,
  Shield,
  CreditCard,
  AlertTriangle,
  Globe,
  Mail,
} from "lucide-react";
import { motion } from "framer-motion";
import Footer from "@/components/footer";

export default function TermsAndConditions() {
  const sections = [
    {
      icon: FileText,
      title: "1. Introduction",
      text: `Welcome to Fyt — your AI-powered styling companion. These Terms outline how you can use Fyt responsibly. By creating an account or using Fyt, you accept these Terms in full.`,
    },
    {
      icon: User,
      title: "2. User Accounts",
      text: `To access our core features, you must create a user account. You agree to provide accurate details and keep your credentials secure. You’re responsible for all activities performed through your account.`,
    },
    {
      icon: Upload,
      title: "3. Uploaded Content & Rights",
      text: `When you upload clothing photos or outfit images, you retain full ownership. You grant Fyt permission to analyze them strictly for generating personalized styling suggestions — never for resale, redistribution, or public display.`,
    },
    {
      icon: Wand2,
      title: "4. AI Styling Functionality",
      text: `Fyt’s AI offers creative styling inspiration based on your wardrobe, preferences, and tones. These are intelligent recommendations, not professional advice — perfect for creative exploration.`,
    },
    {
      icon: Lock,
      title: "5. Privacy & Security",
      text: `We take your privacy seriously. All your personal information and uploaded media are secured under encryption and processed per our Privacy Policy. You may delete your data or account at any time.`,
    },
    {
      icon: CreditCard,
      title: "6. Payments & Subscriptions",
      text: `Fyt offers premium plans (like Style+ and Pro) for advanced styling features. All payments are processed securely in NGN or USD via trusted gateways. Refunds and cancellations follow our in-app policy.`,
    },
    {
      icon: Shield,
      title: "7. Acceptable Use",
      text: `You agree not to misuse Fyt. Do not upload harmful, explicit, or copyrighted content. Any abuse, exploit attempts, or system manipulation may lead to account suspension or permanent restriction.`,
    },
    {
      icon: AlertTriangle,
      title: "8. Limitation of Liability",
      text: `Fyt is provided “as is.” We do not guarantee uninterrupted operation or absolute accuracy. We’re not liable for losses arising from use or inability to use our Service.`,
    },
    {
      icon: Globe,
      title: "9. Jurisdiction & Governing Law",
      text: `These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes will be handled exclusively in Nigerian courts.`,
    },
    {
      icon: Mail,
      title: "10. Contact Us",
      text: `Have questions about our Terms? Reach us anytime at support@fyt.ai — we’re here to assist.`,
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#09090c] text-white overflow-hidden">
      {/* Layered Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0f] via-[#111113] to-[#0b0b0f]" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 space-y-20">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(236,72,153,0.25)]">
            Terms & Conditions
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Please read these Terms carefully — they define your rights,
            responsibilities, and how Fyt operates.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-16">
          {sections.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:border-pink-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
<Icon className="w-6 h-6 text-pink-500" />
                <h2 className="text-xl font-semibold">{title}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-20">
          Last updated: October 2025
        </p>
      </div>
{/* Smooth premium transition into footer */}
<div className="h-32 bg-gradient-to-b from-transparent via-[#0a0a0c] to-[#070707]" />
<Footer />

    </div>
  );
}
