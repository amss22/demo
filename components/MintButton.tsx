"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Shield, DollarSign, Loader2, CheckCircle, AlertCircle,
  ChevronRight,
} from "lucide-react";
import type { MintStatus } from "@/hooks/useMint";

interface MintButtonProps {
  status: MintStatus;
  statusMessage: string;
  progress: number;
  onMint: () => void;
  disabled?: boolean;
}

const STATUS_CONFIG: Record<
  MintStatus,
  { label: string; icon: React.ReactNode; color: string }
> = {
  idle: {
    label: "Mint with MockUSD",
    icon: <Zap className="w-5 h-5" />,
    color: "",
  },
  uploading: {
    label: "Uploading to IPFS...",
    icon: <Loader2 className="w-5 h-5 animate-spin" />,
    color: "",
  },
  approving: {
    label: "Approving MockUSD...",
    icon: <DollarSign className="w-5 h-5 animate-pulse" />,
    color: "",
  },
  signing: {
    label: "Signing transaction...",
    icon: <Shield className="w-5 h-5 animate-pulse" />,
    color: "",
  },
  relaying: {
    label: "UGF Relaying Gas...",
    icon: <Zap className="w-5 h-5 animate-bounce" />,
    color: "",
  },
  confirming: {
    label: "Confirming on-chain...",
    icon: <Loader2 className="w-5 h-5 animate-spin" />,
    color: "",
  },
  success: {
    label: "Minted Successfully!",
    icon: <CheckCircle className="w-5 h-5" />,
    color: "from-green-600 to-emerald-500",
  },
  error: {
    label: "Retry Minting",
    icon: <AlertCircle className="w-5 h-5" />,
    color: "from-red-700 to-red-500",
  },
};

const MINT_STEPS = [
  { label: "Generate Badge", icon: "🎨" },
  { label: "Upload IPFS", icon: "🌐" },
  { label: "MockUSD Approval", icon: "💵" },
  { label: "UGF Relay", icon: "⚡" },
  { label: "Confirmed", icon: "✅" },
];

function getActiveStep(status: MintStatus): number {
  const stepMap: Record<MintStatus, number> = {
    idle: -1,
    uploading: 0,
    approving: 1,
    signing: 2,
    relaying: 3,
    confirming: 3,
    success: 4,
    error: -1,
  };
  return stepMap[status];
}

export default function MintButton({
  status,
  statusMessage,
  progress,
  onMint,
  disabled,
}: MintButtonProps) {
  const config = STATUS_CONFIG[status];
  const isLoading = ["uploading", "approving", "signing", "relaying", "confirming"].includes(status);
  const isSuccess = status === "success";
  const isError = status === "error";
  const activeStep = getActiveStep(status);

  return (
    <div className="space-y-4">
      {/* UGF Info Badges */}
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-purple/15 border border-neon-purple/30 text-xs font-medium text-neon-purple">
          <Zap className="w-3 h-3" />
          Gas Paid by UGF
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-medium text-green-400">
          <Shield className="w-3 h-3" />
          No ETH Needed
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400">
          <DollarSign className="w-3 h-3" />
          Pay with MockUSD
        </div>
      </div>

      {/* Progress steps (shown when minting) */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="glass rounded-2xl p-4 border border-neon-purple/20">
              {/* Progress bar */}
              <div className="h-1.5 bg-dark-400 rounded-full mb-4 overflow-hidden">
                <motion.div
                  className="h-full progress-glow rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Steps */}
              <div className="flex items-center justify-between mb-3">
                {MINT_STEPS.map((step, idx) => (
                  <div key={step.label} className="flex flex-col items-center gap-1">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-500 ${
                        idx <= activeStep
                          ? "bg-neon-gradient shadow-neon-purple scale-110"
                          : "bg-dark-400 text-slate-600"
                      }`}
                    >
                      {idx < activeStep ? "✓" : step.icon}
                    </div>
                    <span className={`text-[9px] hidden sm:block ${idx <= activeStep ? "text-neon-purple" : "text-slate-600"}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Status message */}
              <p className="text-xs text-slate-400 text-center animate-pulse">
                {statusMessage || "Processing..."}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Mint Button */}
      {!isSuccess && (
        <motion.button
          whileHover={{ scale: isLoading || disabled ? 1 : 1.02 }}
          whileTap={{ scale: isLoading || disabled ? 1 : 0.98 }}
          onClick={onMint}
          disabled={isLoading || disabled}
          className={`
            w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-base text-white
            transition-all duration-300 relative overflow-hidden
            ${isError
              ? "bg-gradient-to-r from-red-700 to-red-500 border border-red-500/30"
              : isLoading || disabled
              ? "bg-dark-400 border border-neon-purple/20 cursor-not-allowed opacity-70"
              : "btn-neon shadow-neon-purple"
            }
          `}
        >
          {config.icon}
          {config.label}
          {!isLoading && !isError && <ChevronRight className="w-4 h-4" />}
        </motion.button>
      )}

      {/* UGF explanation */}
      {!isLoading && !isSuccess && (
        <p className="text-xs text-slate-500 text-center leading-relaxed">
          UGF (Universal Gas Framework) pays the ETH gas fee on your behalf.
          You only need MockUSD — no ETH required in your wallet.
        </p>
      )}
    </div>
  );
}
