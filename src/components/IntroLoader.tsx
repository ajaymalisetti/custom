"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADER_TEXTS = [
  "Initializing Emotional AI...",
  "Scanning Memories...",
  "Analyzing Heart Data...",
  "1 Match Found ❤️",
];

interface IntroLoaderProps {
  onComplete: () => void;
  onSkip?: () => void;
}

export default function IntroLoader({ onComplete, onSkip }: IntroLoaderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [particles] = useState(() =>
    Array.from({ length: 80 }, () => ({
      id: Math.random(),
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }))
  );

  useEffect(() => {
    if (currentIndex >= LOADER_TEXTS.length - 1) {
      const timer = setTimeout(onComplete, 1500);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(
      () => setCurrentIndex((i) => i + 1),
      currentIndex === LOADER_TEXTS.length - 2 ? 2000 : 1500
    );
    return () => clearTimeout(timer);
  }, [currentIndex, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#0a0a0f] flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Particles / Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              boxShadow: "0 0 4px rgba(255, 110, 199, 0.8)",
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Scanning line effect */}
      <motion.div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff6ec7] to-transparent"
        style={{
          boxShadow: "0 0 20px #ff6ec7, 0 0 40px rgba(255, 110, 199, 0.5)",
        }}
        animate={{ top: ["0%", "100%"] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,110,199,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,110,199,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Text content */}
      <div className="relative z-10 text-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-[80px] flex items-center justify-center"
          >
            <p
              className={`text-xl md:text-2xl font-light tracking-widest ${
                currentIndex === LOADER_TEXTS.length - 1
                  ? "text-[#ff6ec7] text-glow"
                  : "text-white/90"
              }`}
            >
              {LOADER_TEXTS[currentIndex]}
            </p>
          </motion.div>
        </AnimatePresence>

        {currentIndex < LOADER_TEXTS.length - 1 && (
          <motion.div
            className="mt-6 flex gap-1 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#ff6ec7]"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        )}
      </div>

      {/* Skip button */}
      {onSkip && (
        <motion.button
          onClick={onSkip}
          className="absolute bottom-8 right-8 text-sm text-white/50 hover:text-white/80 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Skip intro
        </motion.button>
      )}
    </motion.div>
  );
}
