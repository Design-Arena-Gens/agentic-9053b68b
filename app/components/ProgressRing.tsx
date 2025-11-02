"use client";

import { motion } from "framer-motion";

interface ProgressRingProps {
  progress: number;
  size?: number;
}

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ProgressRing({ progress, size = 130 }: ProgressRingProps) {
  const strokeDashoffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center"
    >
      <svg
        className="absolute"
        width={size}
        height={size}
        viewBox="0 0 140 140"
      >
        <circle
          className="text-slate-700"
          stroke="rgba(148, 163, 184, 0.35)"
          fill="transparent"
          strokeWidth="10"
          r={RADIUS}
          cx="70"
          cy="70"
        />
        <motion.circle
          className="drop-shadow-lg"
          stroke="url(#progressGradient)"
          fill="transparent"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          animate={{
            strokeDashoffset,
            transition: { ease: "easeInOut", duration: 0.6 }
          }}
          strokeDashoffset={strokeDashoffset}
          r={RADIUS}
          cx="70"
          cy="70"
        />
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(29, 78, 216, 0.9)" />
            <stop offset="100%" stopColor="rgba(236, 72, 153, 0.9)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.35em] text-slate-400">
          mastery
        </span>
        <motion.span
          key={progress}
          className="text-2xl font-semibold gradient-text"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {Math.round(progress)}%
        </motion.span>
      </div>
    </div>
  );
}
