"use client";

import { motion } from "framer-motion";
import { Wallet, ChevronDown, AlertTriangle, Check, Loader2, ExternalLink } from "lucide-react";
import { type WalletState } from "@/hooks/useWallet";
import { formatAddress } from "@/utils/formatAddress";

interface WalletConnectProps {
  wallet: WalletState & {
    connect: () => Promise<void>;
    disconnect: () => void;
    switchToBaseSepolia: () => Promise<void>;
  };
  compact?: boolean;
}

export default function WalletConnect({ wallet, compact }: WalletConnectProps) {
  const { status, address, connect, disconnect, switchToBaseSepolia } = wallet;

  if (status === "connecting") {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-neon-purple/20 text-sm text-slate-400"
      >
        <Loader2 className="w-4 h-4 animate-spin text-neon-purple" />
        {!compact && <span>Connecting...</span>}
      </button>
    );
  }

  if (status === "wrong-network") {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={switchToBaseSepolia}
        className="flex items-center gap-2 px-4 py-2 rounded-xl border border-yellow-500/40 bg-yellow-500/10 text-yellow-400 text-sm font-medium hover:bg-yellow-500/20 transition-all"
      >
        <AlertTriangle className="w-4 h-4" />
        {!compact ? "Switch to Base Sepolia" : "Wrong Network"}
      </motion.button>
    );
  }

  if (status === "connected" && address) {
    return (
      <div className="flex items-center gap-2">
        {/* Network badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-green-400 font-medium">Base Sepolia</span>
        </div>

        {/* Address button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={disconnect}
          title="Click to disconnect"
          className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-neon-purple/30 text-sm font-mono text-neon-purple hover:border-neon-purple/60 hover:bg-neon-purple/10 transition-all"
        >
          <div className="w-5 h-5 rounded-full bg-neon-gradient flex items-center justify-center">
            <Check className="w-3 h-3 text-white" />
          </div>
          {formatAddress(address)}
          {!compact && <ChevronDown className="w-3 h-3 text-slate-500" />}
        </motion.button>
      </div>
    );
  }

  // Disconnected state
  return (
    <motion.button
      whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(168, 85, 247, 0.4)" }}
      whileTap={{ scale: 0.97 }}
      onClick={connect}
      className="btn-neon flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
    >
      <Wallet className="w-4 h-4" />
      {compact ? "Connect" : "Connect Wallet"}
    </motion.button>
  );
}

// ─── Full-page wallet prompt ──────────────────────────────────────────────────
export function WalletPrompt({
  wallet,
  message = "Connect your wallet to continue",
}: {
  wallet: WalletState & {
    connect: () => Promise<void>;
    disconnect: () => void;
    switchToBaseSepolia: () => Promise<void>;
  };
  message?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center gap-6 p-8 glass rounded-3xl border border-neon-purple/20 text-center max-w-sm mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-neon-gradient flex items-center justify-center shadow-neon-purple animate-pulse-glow">
        <Wallet className="w-8 h-8 text-white" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-white mb-2">{message}</h3>
        <p className="text-sm text-slate-400">
          Use MetaMask to connect your wallet. No ETH required to mint badges.
        </p>
      </div>
      <WalletConnect wallet={wallet} />
      <a
        href="https://metamask.io/download/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
      >
        Don&apos;t have MetaMask? Install it free
        <ExternalLink className="w-3 h-3" />
      </a>
    </motion.div>
  );
}
