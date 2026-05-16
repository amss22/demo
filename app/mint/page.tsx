"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ArrowLeft } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useMint } from "@/hooks/useMint";
import BadgeForm from "@/components/BadgeForm";
import NFTPreviewCard from "@/components/NFTPreviewCard";
import MintButton from "@/components/MintButton";
import SuccessScreen from "@/components/SuccessScreen";
import { WalletPrompt } from "@/components/WalletConnect";
import GlowCard from "@/components/GlowCard";
import { generateBadgeSVG } from "@/utils/generateBadgeSVG";
import type { BadgeFormData } from "@/utils/generateMetadata";
import Link from "next/link";

type Step = "form" | "preview" | "success";

export default function MintPage() {
  const wallet = useWallet();
  const { mint, status, statusMessage, progress, result, error, resetMint, isMinting } = useMint();

  const [step, setStep] = useState<Step>("form");
  const [formData, setFormData] = useState<BadgeFormData | null>(null);
  const [svgDataUri, setSvgDataUri] = useState<string | null>(null);

  // Step 1: Form submitted → generate preview
  const handleGenerate = useCallback((data: BadgeFormData) => {
    setFormData(data);
    const svg = generateBadgeSVG(data);
    setSvgDataUri(svg);
    setStep("preview");
  }, []);

  // Step 2: Mint clicked
  const handleMint = useCallback(async () => {
    if (!formData || !wallet.signer || !wallet.address) return;
    await mint(formData, wallet.signer, wallet.address);
    if (status !== "error") {
      // success state managed by hook
    }
  }, [formData, wallet.signer, wallet.address, mint, status]);

  // After success: watch for result
  const handleMintClick = useCallback(async () => {
    if (!formData || !wallet.signer || !wallet.address) return;
    await mint(formData, wallet.signer, wallet.address);
  }, [formData, wallet.signer, wallet.address, mint]);

  // Result watcher — move to success when done
  const isSuccess = status === "success" && result;

  // Reset everything
  const handleMintAnother = useCallback(() => {
    resetMint();
    setFormData(null);
    setSvgDataUri(null);
    setStep("form");
  }, [resetMint]);

  const handleReset = useCallback(() => {
    setStep("form");
    setSvgDataUri(null);
  }, []);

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
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-neon-purple/30 text-xs font-medium text-neon-purple mb-4">
            <Zap className="w-3 h-3" />
            Gasless NFT Minting · Powered by UGF
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Mint Your{" "}
            <span className="text-neon">Achievement Badge</span>
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Fill in your details, preview your badge, then mint it as an NFT —
            without a single drop of ETH.
          </p>
        </motion.div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {(["form", "preview", "success"] as Step[]).map((s, idx) => {
            const stepLabels = ["Details", "Preview", "Mint"];
            const currentIdx = ["form", "preview", "success"].indexOf(step);
            const isActive = s === step;
            const isDone = idx < currentIdx;
            return (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? "bg-neon-purple/20 text-neon-purple border border-neon-purple/40"
                      : isDone
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "text-slate-600 border border-white/5"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isActive
                        ? "bg-neon-purple text-white"
                        : isDone
                        ? "bg-green-500 text-white"
                        : "bg-dark-400 text-slate-600"
                    }`}
                  >
                    {isDone ? "✓" : idx + 1}
                  </span>
                  {stepLabels[idx]}
                </div>
                {idx < 2 && (
                  <div className={`w-6 h-px ${isDone ? "bg-green-500/40" : "bg-white/10"}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {/* Wallet gate */}
          {!wallet.isConnected ? (
            <motion.div
              key="wallet-prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-sm mx-auto"
            >
              <WalletPrompt wallet={wallet} message="Connect wallet to mint your badge" />
            </motion.div>
          ) : !wallet.isCorrectChain ? (
            <motion.div
              key="chain-warning"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-sm mx-auto"
            >
              <GlowCard className="p-8 text-center" glowColor="pink">
                <div className="text-4xl mb-4">⚠️</div>
                <h3 className="font-bold text-white mb-2">Wrong Network</h3>
                <p className="text-slate-400 text-sm mb-6">
                  Please switch to Base Sepolia to mint badges.
                </p>
                <button
                  onClick={wallet.switchToBaseSepolia}
                  className="btn-neon w-full py-3 rounded-xl text-sm font-bold text-white"
                >
                  Switch to Base Sepolia
                </button>
              </GlowCard>
            </motion.div>
          ) : isSuccess && result && formData && svgDataUri ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <GlowCard className="p-6 md:p-8" glowColor="purple">
                <SuccessScreen
                  result={result}
                  formData={formData}
                  svgDataUri={svgDataUri}
                  onMintAnother={handleMintAnother}
                />
              </GlowCard>
            </motion.div>
          ) : step === "form" ? (
            <motion.div
              key="form-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-lg mx-auto"
            >
              <BadgeForm onGenerate={handleGenerate} />
            </motion.div>
          ) : (
            <motion.div
              key="preview-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto"
            >
              {/* Preview */}
              <NFTPreviewCard
                svgDataUri={svgDataUri}
                formData={formData}
                onReset={handleReset}
              />

              {/* Mint panel */}
              <GlowCard className="p-6 flex flex-col justify-between gap-6" delay={0.15}>
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">
                    Ready to Mint?
                  </h2>
                  <p className="text-sm text-slate-400 mb-5">
                    Confirm your badge details and mint gaslessly using MockUSD.
                    UGF will handle all ETH gas fees.
                  </p>

                  {/* Summary */}
                  {formData && (
                    <div className="space-y-2 mb-6">
                      {[
                        { label: "Name", value: formData.recipientName },
                        { label: "Event", value: formData.eventName },
                        { label: "Achievement", value: formData.achievementTitle },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex gap-2">
                          <span className="text-xs text-slate-500 w-24 flex-shrink-0 pt-0.5">
                            {label}
                          </span>
                          <span className="text-xs text-white font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Error display */}
                  {error && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 mb-4">
                      {error}
                    </div>
                  )}
                </div>

                <MintButton
                  status={status}
                  statusMessage={statusMessage}
                  progress={progress}
                  onMint={handleMintClick}
                  disabled={!wallet.isConnected || !wallet.isCorrectChain}
                />
              </GlowCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
