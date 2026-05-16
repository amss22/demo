"use client";

import { motion } from "framer-motion";
import { ExternalLink, Calendar, Trophy, Zap, RefreshCw } from "lucide-react";
import type { StoredBadge } from "@/hooks/useMint";
import { getBlockExplorerTxUrl } from "@/utils/chainConfig";
import { formatDate } from "@/utils/formatAddress";
import GlowCard from "./GlowCard";
import Link from "next/link";

interface BadgeCollectionProps {
  badges: StoredBadge[];
  isLoading: boolean;
  onRefresh?: () => void;
}

// Shimmer skeleton card
function SkeletonCard() {
  return (
    <div className="glass rounded-2xl border border-neon-purple/10 p-4 space-y-3">
      <div className="shimmer h-48 rounded-xl" />
      <div className="shimmer h-4 rounded-full w-3/4" />
      <div className="shimmer h-3 rounded-full w-1/2" />
      <div className="shimmer h-8 rounded-xl" />
    </div>
  );
}

// Empty state
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="w-24 h-24 rounded-full bg-neon-purple/10 border-2 border-dashed border-neon-purple/30 flex items-center justify-center mb-6 animate-pulse">
        <Trophy className="w-10 h-10 text-neon-purple/50" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">No Badges Yet</h3>
      <p className="text-slate-400 text-sm mb-6 max-w-xs">
        Mint your first achievement badge to see it here. It only takes 30 seconds!
      </p>
      <Link
        href="/mint"
        className="btn-neon flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white"
      >
        <Zap className="w-4 h-4" />
        Mint Your First Badge
      </Link>
    </motion.div>
  );
}

// Individual badge card
function BadgeCard({ badge, index }: { badge: StoredBadge; index: number }) {
  return (
    <GlowCard
      delay={index * 0.08}
      className="p-4 flex flex-col gap-3 group"
      glowColor="purple"
    >
      {/* Badge image */}
      <div className="relative overflow-hidden rounded-xl">
        {badge.svgDataUri ? (
          <motion.img
            src={badge.svgDataUri}
            alt={`${badge.recipientName} badge`}
            className="w-full group-hover:scale-105 transition-transform duration-500"
            style={{ imageRendering: "crisp-edges" }}
          />
        ) : (
          <div className="h-48 bg-dark-400 rounded-xl flex items-center justify-center">
            <Trophy className="w-12 h-12 text-neon-purple/40" />
          </div>
        )}

        {/* UGF overlay chip */}
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-neon-purple/30 text-[10px] text-neon-purple font-medium">
          <Zap className="w-2.5 h-2.5" />
          UGF
        </div>
      </div>

      {/* Badge info */}
      <div className="space-y-1.5 flex-1">
        <h3 className="font-bold text-white text-sm leading-tight line-clamp-2">
          {badge.achievementTitle}
        </h3>
        <div className="flex items-center gap-1.5 text-slate-400">
          <Calendar className="w-3 h-3 flex-shrink-0" />
          <span className="text-xs truncate">{badge.eventName}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500">
          <Trophy className="w-3 h-3 flex-shrink-0" />
          <span className="text-xs">
            {formatDate(Math.floor(badge.mintedAt / 1000))}
          </span>
        </div>
      </div>

      {/* View on explorer */}
      <a
        href={getBlockExplorerTxUrl(badge.txHash)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium text-slate-400 border border-neon-purple/10 hover:border-neon-purple/40 hover:text-neon-purple hover:bg-neon-purple/5 transition-all"
      >
        <ExternalLink className="w-3 h-3" />
        View Transaction
      </a>
    </GlowCard>
  );
}

export default function BadgeCollection({
  badges,
  isLoading,
  onRefresh,
}: BadgeCollectionProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            My Badges
            {badges.length > 0 && (
              <span className="ml-2 text-sm font-normal px-2 py-0.5 rounded-full bg-neon-purple/20 text-neon-purple border border-neon-purple/30">
                {badges.length}
              </span>
            )}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Your gasless achievement NFT collection
          </p>
        </div>
        {onRefresh && (
          <button
            onClick={onRefresh}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          : badges.length === 0
          ? <EmptyState />
          : badges.map((badge, i) => (
              <BadgeCard key={badge.id} badge={badge} index={i} />
            ))}
      </div>
    </div>
  );
}
