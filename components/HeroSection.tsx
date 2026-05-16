"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Award, ChevronDown } from "lucide-react";
import { generateBadgeSVG } from "@/utils/generateBadgeSVG";
import { useMemo } from "react";

const DEMO_BADGE = {
  recipientName: "Alex Johnson",
  eventName: "ETH India 2025",
  achievementTitle: "Best Web3 Innovation",
};

const FEATURES = [
  {
    icon: Zap,
    color: "text-neon-purple",
    bg: "bg-neon-purple/15 border-neon-purple/30",
    title: "Gasless Minting",
    desc: "UGF pays all ETH gas fees so you never need ETH in your wallet.",
  },
  {
    icon: Shield,
    color: "text-neon-cyan",
    bg: "bg-neon-cyan/15 border-neon-cyan/30",
    title: "MockUSD Payments",
    desc: "Pay with MockUSD stablecoins. Simple, familiar, no gas complexity.",
  },
  {
    icon: Award,
    color: "text-neon-pink",
    bg: "bg-neon-pink/15 border-neon-pink/30",
    title: "ERC-721 NFTs",
    desc: "Standards-compliant achievement badges on Base Sepolia blockchain.",
  },
];

export default function HeroSection() {
  const demoBadgeSvg = useMemo(() => generateBadgeSVG(DEMO_BADGE), []);

  return (
    <section className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center overflow-hidden">
      {/* Background mesh */}
      <div className="absolute inset-0 bg-hero-gradient cyber-grid pointer-events-none" />

      {/* Main content */}
      <div className="container-app relative z-10 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            {/* Badge label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-purple/30 text-sm font-medium text-neon-purple mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-neon-purple animate-pulse" />
              Powered by Universal Gas Framework
              <Zap className="w-3.5 h-3.5" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4"
            >
              Claim Your
              <br />
              <span className="text-neon">Achievement NFT</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-lg text-slate-400 mb-3 max-w-lg mx-auto lg:mx-0"
            >
              Mint NFTs without ETH using Universal Gas Framework.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="text-sm text-slate-500 mb-8 max-w-md mx-auto lg:mx-0"
            >
              UGF handles gas fees invisibly. Pay with MockUSD and get your
              achievement badge on-chain in seconds.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Link
                href="/mint"
                className="btn-neon flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-bold text-white shadow-neon-purple"
              >
                <Zap className="w-5 h-5" />
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/collection"
                className="btn-ghost flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-base font-medium"
              >
                View Badges
              </Link>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-4 mt-8 justify-center lg:justify-start"
            >
              {[
                { dot: "bg-green-400", text: "No ETH Required" },
                { dot: "bg-neon-purple", text: "Gasless via UGF" },
                { dot: "bg-blue-400", text: "Base Sepolia" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                  <span className="text-xs text-slate-400">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Floating NFT card */}
          <div className="flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="relative"
            >
              {/* Background glow */}
              <div
                className="absolute inset-0 blur-3xl opacity-40 rounded-3xl"
                style={{
                  background: "radial-gradient(ellipse, rgba(168,85,247,0.5) 0%, rgba(236,72,153,0.3) 50%, transparent 80%)",
                }}
              />

              {/* Floating card */}
              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
                style={{ filter: "drop-shadow(0 0 30px rgba(168,85,247,0.5))" }}
              >
                <img
                  src={demoBadgeSvg}
                  alt="CampusPass demo NFT badge"
                  className="w-64 sm:w-72 rounded-3xl"
                />
              </motion.div>

              {/* Orbiting decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-80 h-80 rounded-full border border-neon-purple/10 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-neon-purple shadow-neon-purple" />
                </div>
              </motion.div>

              {/* Floating chips */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -right-4 px-3 py-2 glass rounded-xl border border-green-500/30 text-xs font-bold text-green-400"
              >
                ⚡ No ETH
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 px-3 py-2 glass rounded-xl border border-neon-purple/30 text-xs font-bold text-neon-purple"
              >
                🏆 ERC-721
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid sm:grid-cols-3 gap-4 mt-16 md:mt-24"
        >
          {FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.title}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass rounded-2xl p-5 border border-neon-purple/10 hover:border-neon-purple/30 transition-all duration-300 cursor-default"
            >
              <div className={`inline-flex p-2.5 rounded-xl border mb-4 ${feat.bg}`}>
                <feat.icon className={`w-5 h-5 ${feat.color}`} />
              </div>
              <h3 className="font-bold text-white text-sm mb-2">{feat.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-600"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
