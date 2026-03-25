"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const MESSAGE =
  "You are not just a part of my life...\nYou are the best thing that ever happened to me.";

export default function MessageSection() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= MESSAGE.length) return;

    const timer = setTimeout(() => {
      setDisplayedText(MESSAGE.slice(0, currentIndex + 1));
      setCurrentIndex((i) => i + 1);
    }, 50);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section className="py-24 px-6 relative">
      {/* Glowing heart background */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#ff6ec7] opacity-10 select-none pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ fontSize: " clamp(80px, 20vw, 200px)" }}
      >
        ❤️
      </motion.div>

      <motion.div
        className="relative max-w-2xl mx-auto text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed text-white/95 whitespace-pre-line min-h-[120px]">
          {displayedText}
          <motion.span
            className="inline-block w-0.5 h-6 md:h-8 bg-[#ff6ec7] ml-1 align-middle"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        </p>
      </motion.div>
    </section>
  );
}
