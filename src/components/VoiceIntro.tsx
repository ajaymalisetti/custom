"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const VOICE_TEXT =
  "Out of billions of people, I found someone special. Her smile... her presence... everything feels different.";

interface VoiceIntroProps {
  onComplete: () => void;
  isMuted: boolean;
  onVoiceStart?: () => void;
}

export default function VoiceIntro({
  onComplete,
  isMuted,
  onVoiceStart,
}: VoiceIntroProps) {
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setTimeout(onComplete, 8000);
      return;
    }

    const synth = window.speechSynthesis;
    synthRef.current = synth;

    const utterance = new SpeechSynthesisUtterance(VOICE_TEXT);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = synth.getVoices();
    const preferredVoice =
      voices.find((v) => v.name.includes("Samantha")) ||
      voices.find((v) => v.name.includes("Google US English")) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onend = () => {
      setTimeout(onComplete, 500);
    };

    utteranceRef.current = utterance;

    if (!isMuted) {
      onVoiceStart?.();
      synth.speak(utterance);
    } else {
      setTimeout(onComplete, 8000);
    }
  }, [isMuted, onComplete, onVoiceStart]);

  useEffect(() => {
    if ("speechSynthesis" in window) {
      const synth = window.speechSynthesis;
      const loadVoices = () => {
        synth.getVoices();
      };
      loadVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(speak, 800);
    return () => {
      clearTimeout(timer);
      if (synthRef.current && utteranceRef.current) {
        synthRef.current.cancel();
      }
    };
  }, [speak]);

  return (
    <motion.div
      className="relative min-h-[40vh] flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.p
        className="text-lg md:text-xl lg:text-2xl text-center max-w-2xl leading-relaxed text-white/90"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Out of billions of people, I found someone special.
        <br />
        <span className="text-[#ff6ec7]">Her smile... her presence...</span>
        <br />
        everything feels different.
      </motion.p>
    </motion.div>
  );
}
