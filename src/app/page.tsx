"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import IntroLoader from "@/components/IntroLoader";
import VoiceIntro from "@/components/VoiceIntro";
import PhotoShowcase from "@/components/PhotoShowcase";
import MessageSection from "@/components/MessageSection";
import InteractiveMoment from "@/components/InteractiveMoment";
import LoveGame from "@/components/LoveGame";
import FinalScreen from "@/components/FinalScreen";
import AmbientMusic from "@/components/AmbientMusic";
import Controls from "@/components/Controls";
import { showcasePhotos } from "@/assets/showcasePhotos";
import backgroundPhoto from "@/assets/Peachy_20260319_210724937.jpg";

export default function Home() {
  const [phase, setPhase] = useState<"loader" | "voice" | "main" | "final">(
    "loader"
  );
  const [muted, setMuted] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const smoothParallaxX = useSpring(parallaxX, { stiffness: 45, damping: 20 });
  const smoothParallaxY = useSpring(parallaxY, { stiffness: 45, damping: 20 });

  const handleLoaderComplete = useCallback(() => {
    setPhase("voice");
  }, []);

  const handleVoiceComplete = useCallback(() => {
    setPhase("main");
  }, []);

  const handleSkip = useCallback(() => {
    if (phase === "loader") {
      setPhase("voice");
    } else if (phase === "voice") {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setPhase("main");
    }
  }, [phase]);

  const handleScrollToFinal = useCallback(() => {
    setShowFinal(true);
  }, []);

  const handleMusicStart = useCallback(() => {
    setMusicPlaying(true);
  }, []);

  const handleParallaxMove = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const { innerWidth, innerHeight } = window;
      const offsetX = (event.clientX / innerWidth - 0.5) * 16;
      const offsetY = (event.clientY / innerHeight - 0.5) * 16;
      parallaxX.set(offsetX);
      parallaxY.set(offsetY);
    },
    [parallaxX, parallaxY]
  );

  const resetParallax = useCallback(() => {
    parallaxX.set(0);
    parallaxY.set(0);
  }, [parallaxX, parallaxY]);

  return (
    <main
      className="min-h-screen bg-[#0a0a0f] relative"
      onMouseMove={handleParallaxMove}
      onMouseLeave={resetParallax}
    >
      {/* Background photo */}
      <motion.div
        className="fixed inset-0 pointer-events-none bg-cover bg-center"
        style={{
          x: smoothParallaxX,
          y: smoothParallaxY,
          backgroundImage: `url(${backgroundPhoto.src})`,
        }}
      />

      {/* Background gradient overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,15,0.68), rgba(10,10,15,0.82)), radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255, 110, 199, 0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(168, 85, 247, 0.06) 0%, transparent 50%)",
        }}
      />

      <AmbientMusic muted={muted} play={musicPlaying} />

      <Controls
        onSkip={handleSkip}
        muted={muted}
        onMuteToggle={() => setMuted((m) => !m)}
        showSkip={phase === "loader" || phase === "voice"}
      />

      <AnimatePresence>
        {phase === "loader" && (
          <IntroLoader onComplete={handleLoaderComplete} onSkip={handleSkip} />
        )}
      </AnimatePresence>

      {phase === "voice" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pt-32 pb-20"
        >
          <VoiceIntro
            onComplete={handleVoiceComplete}
            isMuted={muted}
          />
        </motion.div>
      )}

      {phase === "main" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <PhotoShowcase photos={showcasePhotos} />
          <MessageSection />
          <InteractiveMoment />
          <LoveGame />
          <FinalSection onReveal={handleScrollToFinal} />
        </motion.div>
      )}

      <FinalScreen show={showFinal} onMusicStart={handleMusicStart} />
    </main>
  );
}

function FinalSection({ onReveal }: { onReveal: () => void }) {
  const [showButton, setShowButton] = useState(false);

  return (
    <section className="py-24 px-6">
      <motion.div
        className="max-w-xl mx-auto text-center"
        onViewportEnter={() => setShowButton(true)}
        viewport={{ once: true, amount: 0.3 }}
      >
        {showButton && (
          <motion.button
            onClick={onReveal}
            className="px-8 py-3 rounded-xl glass-panel border border-white/20 text-white/80 font-light hover:border-[#a855f7]/50 hover:text-white transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Continue to the end →
          </motion.button>
        )}
      </motion.div>
    </section>
  );
}
