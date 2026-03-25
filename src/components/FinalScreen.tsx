"use client";

import { motion } from "framer-motion";

const FINAL_MESSAGE =
  "In every timeline...\nI would still choose you.";

interface FinalScreenProps {
  show: boolean;
  onMusicStart?: () => void;
}

export default function FinalScreen({ show, onMusicStart }: FinalScreenProps) {
  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0a0a0f]/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      onAnimationComplete={onMusicStart}
    >
      <motion.div
        className="text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <p className="text-2xl md:text-4xl lg:text-5xl font-light leading-relaxed text-white/95 whitespace-pre-line text-glow">
          {FINAL_MESSAGE}
        </p>
        <motion.div
          className="mt-12 text-6xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ❤️
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
