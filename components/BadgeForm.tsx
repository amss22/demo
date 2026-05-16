"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Calendar, Award, ChevronRight, Sparkles } from "lucide-react";
import GlowCard from "./GlowCard";
import type { BadgeFormData } from "@/utils/generateMetadata";

interface BadgeFormProps {
  onGenerate: (data: BadgeFormData) => void;
  isDisabled?: boolean;
}

export default function BadgeForm({ onGenerate, isDisabled }: BadgeFormProps) {
  const [form, setForm] = useState<BadgeFormData>({
    recipientName: "",
    eventName: "",
    achievementTitle: "",
  });
  const [errors, setErrors] = useState<Partial<BadgeFormData>>({});

  const validate = (): boolean => {
    const errs: Partial<BadgeFormData> = {};
    if (!form.recipientName.trim()) errs.recipientName = "Name is required";
    if (!form.eventName.trim()) errs.eventName = "Event name is required";
    if (!form.achievementTitle.trim())
      errs.achievementTitle = "Achievement is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onGenerate(form);
    }
  };

  const handleChange = (field: keyof BadgeFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const FIELDS = [
    {
      key: "recipientName" as const,
      label: "Full Name",
      placeholder: "e.g. Alex Johnson",
      icon: User,
      hint: "Name that will appear on your NFT badge",
    },
    {
      key: "eventName" as const,
      label: "Event Name",
      placeholder: "e.g. ETH India 2025",
      icon: Calendar,
      hint: "Hackathon, course, or event you participated in",
    },
    {
      key: "achievementTitle" as const,
      label: "Achievement Title",
      placeholder: "e.g. Best Web3 Project",
      icon: Award,
      hint: "The specific achievement or award you earned",
    },
  ];

  return (
    <GlowCard className="p-6 md:p-8" delay={0.1}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-neon-gradient flex items-center justify-center shadow-neon-purple">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">Badge Details</h2>
          <p className="text-xs text-slate-400">Fill in your achievement info</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {FIELDS.map(({ key, label, placeholder, icon: Icon, hint }, idx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 + 0.2 }}
          >
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              {label}
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Icon className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={form[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={placeholder}
                disabled={isDisabled}
                className={`input-neon w-full pl-10 pr-4 py-3 rounded-xl text-sm font-medium transition-all
                  ${errors[key] ? "border-red-500/60 shadow-[0_0_0_2px_rgba(239,68,68,0.1)]" : ""}
                  ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}
                `}
              />
            </div>
            {errors[key] ? (
              <p className="text-xs text-red-400 mt-1">{errors[key]}</p>
            ) : (
              <p className="text-xs text-slate-600 mt-1">{hint}</p>
            )}
          </motion.div>
        ))}

        <motion.button
          type="submit"
          disabled={isDisabled}
          whileHover={{ scale: isDisabled ? 1 : 1.02 }}
          whileTap={{ scale: isDisabled ? 1 : 0.98 }}
          className={`btn-neon w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold mt-6
            ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}
          `}
        >
          <Sparkles className="w-4 h-4" />
          Generate Badge Preview
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </form>
    </GlowCard>
  );
}
