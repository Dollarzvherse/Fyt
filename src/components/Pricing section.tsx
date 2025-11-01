"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Free",
      desc: "Perfect for beginners testing Fyt’s AI styling.",
      monthlyUSD: 0,
      yearlyUSD: 0,
      monthlyNGN: 0,
      yearlyNGN: 0,
      limit: "10 outfits per month",
      features: [
        "✔ AI styling suggestions",
        "✔ Save favorite looks",
        "✔ Basic recommendations",
        "✖ No watermark removal",
      ],
      button: "Start Free",
    },
   {
  name: "Style+",
  desc: "For enthusiasts expanding their wardrobe creativity.",
  monthlyUSD: 2.38,
  yearlyUSD: 23.8,
  monthlyNGN: 3500,
  yearlyNGN: 35000,
  limit: "30 outfits per month",
  features: [
    "✔ Unlimited AI styling suggestions",
    "✔ Save & organize styled looks",
    "✔ Trend-based outfit ideas",
    "✔ No watermark",
    "✔ Upload outfit images for analysis",
    "✖ Collaboration tools",

  ],
  button: "Subscribe",
},
{
  name: "Pro",
  desc: "For creators, stylists & brands who want full access.",
  monthlyUSD: 6.81,
  yearlyUSD: 68.1,
  monthlyNGN: 10000,
  yearlyNGN: 100000,
  limit: "Unlimited outfits",
  features: [
    "✔ Unlimited AI styling suggestions",
    "✔ Save & organize styled looks",
    "✔ Trend-based outfit ideas",
    "✔ No watermark",
    "✔ Smart wardrobe management",
    "✔ Early access to beta tools",
    "✔ Premium support",
    "✔ Upload outfit images for analysis",
    "✔ Collaboration tools (coming soon)",
  ],
  button: "Go Pro",
  popular: true,
},

  ];

  return (
    <section
      id="pricing"
      className="relative w-full min-h-screen  text-white flex flex-col items-center justify-center px-6 py-24 overflow-hidden"
    >
        {/* <div className="absolute inset-0 z-0">
  <Image
    src="fyt/public/empty-dark-blue-with-black-vignette-studio-well-use-as-backgroun.jpg"
    alt="Background Glow"
    fill
    className="object-cover opacity-80 animate-pulse"
    priority
  />
</div> */}

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-3">Choose Your Plan</h2>
        <p className="text-gray-400 max-w-lg mx-auto">
          Start styling smarter with flexible pricing for every fashion journey.
        </p>
      </div>

      {/* Toggle */}
      <div className="flex items-center bg-white/5 border border-white/10 rounded-full mb-14 px-2 py-1 relative">
        <motion.div
          className="absolute bg-gradient-to-r from-purple-600 to-pink-600 rounded-full h-[34px] w-[90px]"
          animate={{ x: isYearly ? 95 : 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 15 }}
        />
        <button
          onClick={() => setIsYearly(false)}
          className={`relative z-10 px-5 py-1.5 rounded-full text-sm font-medium ${
            !isYearly ? "text-white" : "text-gray-400"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setIsYearly(true)}
          className={`relative z-10 px-5 py-1.5 rounded-full text-sm font-medium ${
            isYearly ? "text-white" : "text-gray-400"
          }`}
        >
          Yearly
        </button>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            whileHover={{ y: -8 }}
            className={`relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md flex flex-col justify-between ${
              plan.popular ? "border-purple-600/30 bg-gradient-to-b from-purple-600/20 to-pink-600/20" : ""
            }`}
          >
            {plan.popular && (
              <span className="absolute top-5 right-5 bg-gradient-to-r from-purple-600 to-pink-600 text-xs px-3 py-1 rounded-full font-semibold">
                Most Popular
              </span>
            )}

            <div>
              <h3 className="text-2xl font-semibold mb-3">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>

              {/* Pricing */}
              <div className="mb-1 flex flex-col">
                <motion.p
                  key={isYearly ? "yearly" : "monthly"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-4xl font-bold"
                >
                  ${isYearly ? plan.yearlyUSD : plan.monthlyUSD}
                </motion.p>
                <p className="text-gray-400 text-md font-semibold">
                  ₦{isYearly ? plan.yearlyNGN.toLocaleString() : plan.monthlyNGN.toLocaleString()}
                </p>
              </div>

              <p className="text-gray-400 mb-6">{plan.limit}</p>

              {/* Features */}
              <ul className="space-y-2 text-sm text-gray-300">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            <button className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 w-full py-2 rounded-full font-medium hover:shadow-[0_0_15px_rgba(168,85,247,0.5)] transition">
              {plan.button}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
