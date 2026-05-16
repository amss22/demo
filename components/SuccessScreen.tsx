"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle, ExternalLink, Share2, Trophy, Zap,
  Copy, ArrowRight
} from "lucide-react";
import type { MintResult } from "@/hooks/useMint";
import type { BadgeFormData } from "@/utils/generateMetadata";
import { getBlockExplorerTxUrl } from "@/utils/chainConfig";
import { formatTxHash, copyToClipboard } from "@/utils/formatAddress";
import GlowCard from "./GlowCard";
import Link from "next/link";
import toast from "react-hot-toast";

interface SuccessScreenProps {
  result: MintResult;
  formData: BadgeFormData;
  svgDataUri: string;
  onMintAnother: () => void;
}

// Simple confetti burst using CSS
function ConfettiBurst() {
  const colors = ["#a855f7", "#ec4899", "#22d3ee", "#10b981", "#f59e0b", "#3b82f6"];
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10px",
            backgroundColor: colors[i % colors.length],
          }}
          animate={{
            y: ["0vh", `${80 + Math.random() * 20}vh`],
            x: [(Math.random() - 0.5) * 200],
            rotate: [0, Math.random() * 360 * (Math.random() > 0.5 ? 1 : -1)],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 0.8,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

export default function SuccessScreen({
  result,
  formData,
  svgDataUri,
  onMintAnother,
}: SuccessScreenProps) {
  const hasMounted = useRef(false);

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  const txUrl = getBlockExplorerTxUrl(result.txHash);

  const handleCopyTx = async () => {
    const ok = await copyToClipboard(result.txHash);
    if (ok) toast.success("Transaction hash copied!");
  };

  const handleShare = async () => {
    const text = `🏆 Just minted my "${formData.achievementTitle}" NFT badge at ${formData.eventName}! Powered by @CampusPass — no ETH needed, gasless via UGF! #Web3 #NFT #Gasless`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "CampusPass Achievement", text, url: txUrl });
      } catch {
        await copyToClipboard(text);
        toast.success("Share text copied!");
      }
    } else {
      await copyToClipboard(text);
      toast.success("Share text copied to clipboard!");
    }
  };

  return (
    <>
      <ConfettiBurst />

      <div className="space-y-6">
        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500/40 mb-4 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Badge Minted! 🎉</h2>
          <p className="text-slate-400 text-sm">
            Your achievement NFT is now live on Base Sepolia
          </p>
        </motion.div>

        {/* NFT preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <div
            className="w-48 rounded-2xl overflow-hidden"
            style={{ filter: "drop-shadow(0 0 20px rgba(168,85,247,0.5))" }}
          >
            <motion.img
              src={svgDataUri}
              alt="Minted NFT badge"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-full"
            />
          </div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { label: "Gas Paid", value: "By UGF", icon: "⚡", color: "text-neon-purple" },
            { label: "ETH Used", value: "0 ETH", icon: "🔑", color: "text-green-400" },
            { label: "MockUSD", value: `$${result.mockUsdCharged || "0.003"}`, icon: "💵", color: "text-blue-400" },
          ].map((stat) => (
            <GlowCard key={stat.label} className="p-3 text-center" hover={false} animate={false}>
              <div className="text-xl mb-1">{stat.icon}</div>
              <div className={`text-sm font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </GlowCard>
          ))}
        </motion.div>

        {/* TX Hash */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlowCard className="p-4" hover={false} animate={false}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 font-medium">Transaction Hash</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                Confirmed ✓
              </span>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-xs text-neon-purple font-mono truncate">
                {formatTxHash(result.txHash, 10)}
              </code>
              <button
                onClick={handleCopyTx}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </GlowCard>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col gap-3"
        >
          <a
            href={txUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-bold text-white"
          >
            <ExternalLink className="w-4 h-4" />
            View on BaseScan
          </a>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleShare}
              className="btn-ghost flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>

            <Link
              href="/collection"
              className="btn-ghost flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-medium"
            >
              <Trophy className="w-4 h-4" />
              My Badges
            </Link>
          </div>

          <button
            onClick={onMintAnother}
            className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <Zap className="w-4 h-4" />
            Mint Another Badge
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </>
  );
}
