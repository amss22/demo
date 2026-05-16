"use client";

import { motion } from "framer-motion";
import { Trophy, Zap, ArrowLeft } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useBadges } from "@/hooks/useBadges";
import BadgeCollection from "@/components/BadgeCollection";
import { WalletPrompt } from "@/components/WalletConnect";
import { formatAddress } from "@/utils/formatAddress";
import Link from "next/link";

export default function CollectionPage() {
  const wallet = useWallet();
  const { badges, isLoading, refetch } = useBadges();

  return (
    <div className="min-h-screen bg-cyber-mesh">
      <div className="container-app py-8 md:py-12">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-neon-gradient flex items-center justify-center shadow-neon-purple">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  Achievement{" "}
                  <span className="text-neon">Collection</span>
                </h1>
              </div>
              {wallet.address && (
                <p className="text-sm text-slate-500 ml-13 pl-13">
                  <span className="font-mono text-neon-purple">
                    {formatAddress(wallet.address, 6)}
                  </span>
                  <span className="mx-2 text-slate-700">·</span>
                  <span className="text-slate-500">Base Sepolia</span>
                </p>
              )}
            </div>

            <Link
              href="/mint"
              className="btn-neon flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
            >
              <Zap className="w-4 h-4" />
              Mint New Badge
            </Link>
          </div>
        </motion.div>

        {/* Stats bar (only when badges exist) */}
        {!isLoading && badges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-3 gap-3 mb-8"
          >
            {[
              { label: "Badges Minted", value: badges.length.toString(), icon: "🏆" },
              { label: "Gas Paid", value: "0 ETH", icon: "⚡" },
              { label: "Sponsor", value: "UGF", icon: "🛡️" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-4 border border-neon-purple/10 text-center"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="font-bold text-white text-lg">{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Content */}
        {!wallet.isConnected ? (
          <div className="max-w-sm mx-auto pt-8">
            <WalletPrompt
              wallet={wallet}
              message="Connect wallet to view your badges"
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <BadgeCollection
              badges={badges}
              isLoading={isLoading}
              onRefresh={refetch}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
