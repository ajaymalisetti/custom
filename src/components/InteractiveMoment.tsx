"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const REVEAL_MESSAGE = "You are my peace, my happiness, my future.";

export default function InteractiveMoment() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="py-24 px-6">
      <motion.div
        className="relative z-10 max-w-xl mx-auto text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {!revealed ? (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <motion.button
                type="button"
                onClick={() => setRevealed(true)}
                className="px-10 py-4 rounded-2xl glass-panel border border-[#ff6ec7]/30 text-[#ff6ec7] font-light text-lg tracking-wide hover:border-[#ff6ec7]/60 hover:shadow-[0_0_30px_rgba(255,110,199,0.3)] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Tap to see what you mean to me
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              role="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="py-8"
            >
              <p className="text-2xl md:text-3xl font-light text-white/95 text-glow">
                {REVEAL_MESSAGE}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
