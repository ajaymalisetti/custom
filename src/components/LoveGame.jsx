"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const NO_MESSAGES = [
  "Are you sure? 😢",
  "Think again 🥺",
  "Really? 💔",
  "Don’t do this 😭",
];

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

export default function LoveGame() {
  const containerRef = useRef(null);
  const noButtonRef = useRef(null);
  const [isAccepted, setIsAccepted] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.4,
        duration: 1.2 + Math.random() * 0.8,
        size: 14 + Math.round(Math.random() * 12),
      })),
    []
  );

  const getContainerMetrics = useCallback(() => {
    const container = containerRef.current;
    const noBtn = noButtonRef.current;
    if (!container || !noBtn) return null;

    const containerRect = container.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    return {
      width: containerRect.width,
      height: containerRect.height,
      btnW: noRect.width,
      btnH: noRect.height,
    };
  }, []);

  const randomizeNoButton = useCallback(() => {
    const metrics = getContainerMetrics();
    if (!metrics) return;

    const edgeGap = 12;
    const maxX = metrics.width / 2 - metrics.btnW - edgeGap;
    const maxY = metrics.height / 2 - metrics.btnH - edgeGap;
    const minX = -(metrics.width / 2) + edgeGap;
    const minY = -(metrics.height / 2) + edgeGap;

    const randomX = minX + Math.random() * (maxX - minX);
    const randomY = minY + Math.random() * (maxY - minY);

    setNoButtonPosition({
      x: clamp(randomX, minX, maxX),
      y: clamp(randomY, minY, maxY),
    });
  }, [getContainerMetrics]);

  const rotateNoMessage = useCallback(() => {
    setMessageIndex((prev) => (prev + 1) % NO_MESSAGES.length);
  }, []);

  const handleMouseMove = useCallback(
    (event) => {
      if (isAccepted) return;

      const container = containerRef.current;
      const noBtn = noButtonRef.current;
      if (!container || !noBtn) return;

      const containerRect = container.getBoundingClientRect();
      const noRect = noBtn.getBoundingClientRect();
      const mouseX = event.clientX;
      const mouseY = event.clientY;
      const btnCenterX = noRect.left + noRect.width / 2;
      const btnCenterY = noRect.top + noRect.height / 2;

      const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);
      if (distance < 95) {
        randomizeNoButton();
        rotateNoMessage();
        setNoHoverCount((c) => c + 1);
      }

      // Mobile / narrow screens: still allow occasional evasive movement.
      if (window.innerWidth < 768 && Math.random() < 0.015) {
        randomizeNoButton();
      }
    },
    [isAccepted, randomizeNoButton, rotateNoMessage]
  );

  const handleNoAttempt = useCallback(() => {
    rotateNoMessage();
    randomizeNoButton();
    setNoHoverCount((c) => c + 1);
  }, [randomizeNoButton, rotateNoMessage]);

  const handleYes = useCallback(() => {
    setIsAccepted(true);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 1400);
  }, []);

  return (
    <section className="px-6 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <motion.div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-pink-400/20 via-fuchsia-500/15 to-purple-500/20 p-8 md:p-10 glass-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          animate={isAccepted ? { scale: [1, 1.03, 1] } : {}}
          transition={{ duration: 0.45 }}
          style={{
            boxShadow:
              "0 0 30px rgba(255, 110, 199, 0.2), inset 0 0 80px rgba(168, 85, 247, 0.08)",
          }}
        >
          <AnimatePresence>
            {showHearts &&
              hearts.map((heart) => (
                <motion.span
                  key={heart.id}
                  className="pointer-events-none absolute z-20 select-none"
                  style={{
                    left: `${heart.x}%`,
                    bottom: "24%",
                    fontSize: `${heart.size}px`,
                  }}
                  initial={{ opacity: 0, y: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 1, 0], y: -140, scale: [0.8, 1.15, 0.95] }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: heart.duration,
                    delay: heart.delay,
                    ease: "easeOut",
                  }}
                >
                  💕
                </motion.span>
              ))}
          </AnimatePresence>

          {/* Teddy bears */}
          <motion.div
            className="pointer-events-none absolute left-4 top-6 text-5xl md:left-8 md:text-6xl"
            animate={
              isAccepted
                ? { y: [0, -10, 0], rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }
                : { y: [0, -7, 0], rotate: [0, -2, 2, 0] }
            }
            transition={{
              duration: isAccepted ? 0.8 : 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            🧸
          </motion.div>
          <motion.div
            className="pointer-events-none absolute right-4 top-6 text-5xl md:right-8 md:text-6xl"
            animate={
              isAccepted
                ? { y: [0, -10, 0], rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }
                : noHoverCount > 0
                  ? { x: [0, -4, 4, -3, 3, 0], rotate: [0, -3, 3, 0], y: [0, -5, 0] }
                  : { y: [0, -7, 0], rotate: [0, 2, -2, 0] }
            }
            transition={{
              duration: isAccepted ? 0.8 : noHoverCount > 0 ? 0.55 : 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {noHoverCount > 0 && !isAccepted ? "🧸🥺" : "🧸"}
          </motion.div>

          <div className="relative z-10 mx-auto mt-12 flex min-h-[280px] max-w-xl flex-col items-center justify-center text-center">
            <motion.h3
              className="text-3xl font-semibold text-white md:text-4xl text-glow"
              animate={isAccepted ? { scale: [1, 1.06, 1] } : {}}
              transition={{ duration: 0.35 }}
            >
              Do you love me? ❤️
            </motion.h3>

            <div className="mt-4 h-8">
              <AnimatePresence mode="wait">
                {isAccepted ? (
                  <motion.p
                    key="yes-msg"
                    className="text-lg text-pink-200 md:text-xl"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    I knew it 😍❤️
                  </motion.p>
                ) : (
                  <motion.p
                    key={`no-msg-${messageIndex}`}
                    className="text-sm text-white/70 md:text-base"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {NO_MESSAGES[messageIndex]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="relative mt-8 h-36 w-full max-w-md">
              <motion.button
                type="button"
                onClick={handleYes}
                className="absolute left-1/2 top-1/2 -translate-x-[115%] -translate-y-1/2 rounded-full border border-pink-200/40 bg-pink-500/80 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,110,199,0.45)] transition md:text-base"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                animate={isAccepted ? { scale: [1, 1.08, 1] } : {}}
              >
                YES 💖
              </motion.button>

              <motion.button
                ref={noButtonRef}
                type="button"
                onMouseEnter={handleNoAttempt}
                onClick={handleNoAttempt}
                className="absolute left-1/2 top-1/2 rounded-full border border-white/30 bg-white/10 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_18px_rgba(168,85,247,0.25)] backdrop-blur transition md:text-base"
                animate={{
                  x: `calc(-50% + ${noButtonPosition.x}px)`,
                  y: `calc(-50% + ${noButtonPosition.y}px)`,
                  rotate: noHoverCount > 0 ? [0, -2, 2, 0] : 0,
                }}
                transition={{
                  x: { type: "spring", stiffness: 220, damping: 18 },
                  y: { type: "spring", stiffness: 220, damping: 18 },
                  rotate: { duration: 0.25 },
                }}
              >
                NO 😢
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
