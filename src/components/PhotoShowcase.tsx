"use client";

import { motion } from "framer-motion";

interface PhotoShowcaseProps {
  photos: string[];
}

export default function PhotoShowcase({ photos }: PhotoShowcaseProps) {
  if (photos.length === 0) return null;

  const loop = [...photos, ...photos];
  const durationSec = Math.max(photos.length * 5, 22);

  return (
    <section className="py-20 px-0 overflow-hidden">
      <motion.h2
        className="text-2xl md:text-3xl font-light text-center mb-12 md:mb-16 text-white/90 px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-[#ff6ec7]">Memories</span> Collected
      </motion.h2>

      <div className="relative w-full">
        {/* Edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-32"
          style={{
            background:
              "linear-gradient(to right, #0a0a0f 0%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-32"
          style={{
            background:
              "linear-gradient(to left, #0a0a0f 0%, transparent 100%)",
          }}
        />

        <div className="overflow-hidden py-4 md:py-6">
          <div
            className="flex w-max gap-6 md:gap-10 animate-marquee-track hover:[animation-play-state:paused]"
            style={
              {
                "--marquee-duration": `${durationSec}s`,
              } as React.CSSProperties
            }
          >
            {loop.map((src, i) => (
              <motion.article
                key={`${src}-${i}`}
                className="group relative shrink-0 w-56 h-72 sm:w-64 sm:h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden glass-panel p-1"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                animate={{ y: [0, -6, 0] }}
                style={{
                  boxShadow:
                    "0 0 28px rgba(255, 110, 199, 0.18), inset 0 0 50px rgba(168, 85, 247, 0.06)",
                }}
                transition={{
                  opacity: {
                    duration: 0.45,
                    delay: (i % photos.length) * 0.06,
                  },
                  y: {
                    duration: 4.2 + (i % 4) * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i % photos.length) * 0.28,
                  },
                }}
              >
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                  <img
                    src={src}
                    alt={`Memory ${(i % photos.length) + 1}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,110,199,0.25) 0%, rgba(168,85,247,0.2) 50%, rgba(59,130,246,0.12) 100%)",
                    boxShadow:
                      "inset 0 0 0 1px rgba(255, 110, 199, 0.35)",
                  }}
                />
              </motion.article>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/40 px-6">
          Hover to pause the stream
        </p>
      </div>
    </section>
  );
}
