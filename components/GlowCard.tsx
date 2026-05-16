"use client";

import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: "purple" | "pink" | "cyan";
  animate?: boolean;
  hover?: boolean;
  delay?: number;
}

const GLOW_CLASSES = {
  purple: "border-neon-purple/20 hover:border-neon-purple/50 hover:shadow-neon-purple",
  pink: "border-neon-pink/20 hover:border-neon-pink/50 hover:shadow-neon-pink",
  cyan: "border-neon-cyan/20 hover:border-neon-cyan/50 hover:shadow-neon-cyan",
};

export default function GlowCard({
  children,
  className = "",
  glowColor = "purple",
  animate = true,
  hover = true,
  delay = 0,
}: GlowCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView && animate) {
      controls.start("visible");
    }
  }, [isInView, animate, controls]);

  return (
    <motion.div
      ref={ref}
      initial={animate ? "hidden" : "visible"}
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, delay, ease: "easeOut" },
        },
      }}
      className={`
        glass rounded-2xl border
        ${hover ? `transition-all duration-300 ${GLOW_CLASSES[glowColor]}` : ""}
        ${GLOW_CLASSES[glowColor].split(" ")[0]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
