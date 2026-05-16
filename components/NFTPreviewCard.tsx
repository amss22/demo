"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Maximize2, Download, RefreshCw } from "lucide-react";
import type { BadgeFormData } from "@/utils/generateMetadata";
import GlowCard from "./GlowCard";

interface NFTPreviewCardProps {
  svgDataUri: string | null;
  formData: BadgeFormData | null;
  onReset?: () => void;
}

export default function NFTPreviewCard({
  svgDataUri,
  formData,
  onReset,
}: NFTPreviewCardProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleDownload = () => {
    if (!svgDataUri || !formData) return;
    const link = document.createElement("a");
    link.href = svgDataUri;
    link.download = `campuspass-${formData.recipientName.replace(/\s+/g, "-").toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!svgDataUri || !formData) {
    return (
      <GlowCard className="p-6 flex flex-col items-center justify-center min-h-[400px] text-center" delay={0.2}>
        <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-neon-purple/30 flex items-center justify-center mb-4 animate-pulse">
          <div className="text-4xl">🏆</div>
        </div>
        <p className="text-slate-400 text-sm">
          Fill in the form to generate your NFT badge preview
        </p>
        <div className="mt-4 flex gap-2">
          {["Name", "Event", "Achievement"].map((label) => (
            <span
              key={label}
              className="text-xs px-2 py-1 rounded-full border border-neon-purple/20 text-slate-500"
            >
              {label}
            </span>
          ))}
        </div>
      </GlowCard>
    );
  }

  return (
    <>
      <GlowCard className="p-4 md:p-6" delay={0.2} glowColor="purple">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-white">Badge Preview</h2>
            <p className="text-xs text-slate-400">Your NFT artwork — ready to mint</p>
          </div>
          <div className="flex items-center gap-2">
            {onReset && (
              <button
                onClick={onReset}
                title="Edit badge details"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={handleDownload}
              title="Download SVG"
              className="p-2 rounded-lg text-slate-400 hover:text-neon-cyan hover:bg-neon-cyan/10 transition-all"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsFullscreen(true)}
              title="View fullscreen"
              className="p-2 rounded-lg text-slate-400 hover:text-neon-purple hover:bg-neon-purple/10 transition-all"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Badge Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="relative flex justify-center"
        >
          {/* Glow behind card */}
          <div
            className="absolute inset-0 rounded-3xl blur-2xl opacity-30 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse, rgba(168,85,247,0.4) 0%, rgba(236,72,153,0.2) 60%, transparent 100%)",
            }}
          />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full max-w-[280px]"
            style={{ filter: "drop-shadow(0 0 20px rgba(168,85,247,0.4))" }}
          >
            <img
              src={svgDataUri}
              alt={`CampusPass badge for ${formData.recipientName}`}
              className="w-full rounded-2xl"
              style={{ imageRendering: "crisp-edges" }}
            />
          </motion.div>
        </motion.div>

        {/* Badge info chips */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          <span className="text-xs px-3 py-1 rounded-full bg-neon-purple/15 border border-neon-purple/30 text-neon-purple font-medium">
            ⚡ Gasless Mint
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 font-medium">
            ✓ ERC-721
          </span>
          <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium">
            Base Sepolia
          </span>
        </div>
      </GlowCard>

      {/* Fullscreen modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFullscreen(false)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-sm w-full"
              style={{ filter: "drop-shadow(0 0 40px rgba(168,85,247,0.6))" }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={svgDataUri}
                alt="CampusPass NFT badge"
                className="w-full rounded-2xl"
              />
              <p className="text-center text-slate-400 text-sm mt-4">
                Click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
