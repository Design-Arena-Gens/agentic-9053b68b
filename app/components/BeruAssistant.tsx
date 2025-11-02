"use client";

import { motion, AnimatePresence } from "framer-motion";

interface BeruAssistantProps {
  message: string | null;
  onDismiss: () => void;
}

export function BeruAssistant({ message, onDismiss }: BeruAssistantProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key="beru"
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 10 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 max-w-xs overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/90 p-4 shadow-2xl shadow-blue-700/40 backdrop-blur"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14">
              <motion.span
                className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/90 via-blue-500/40 to-pink-500/50 blur-xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.8, repeat: Infinity }}
              />
              <motion.div
                className="relative flex h-full w-full items-center justify-center rounded-full border border-blue-400/50 bg-slate-950/70"
                animate={{ rotate: [0, 6, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="gradient-text text-lg font-semibold">Beru</span>
              </motion.div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-300/80">Shadow Companion</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-100">{message}</p>
            </div>
          </div>
          <button
            className="mt-3 text-xs uppercase tracking-[0.3em] text-pink-300/70 transition hover:text-pink-300"
            onClick={onDismiss}
          >
            Dismiss
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
