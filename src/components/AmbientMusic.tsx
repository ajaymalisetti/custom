"use client";

import { useEffect, useRef } from "react";

interface AmbientMusicProps {
  muted: boolean;
  play: boolean;
}

// Fallback: soft ambient track when local /ambient.mp3 is not found
const FALLBACK_AUDIO =
  "https://cdn.pixabay.com/audio/2022/03/10/audio_2fa2c77d0b.mp3";

export default function AmbientMusic({ muted, play }: AmbientMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio("/ambient.mp3");
    audio.loop = true;
    audio.volume = 0.2;
    audio.onerror = () => {
      audio.src = FALLBACK_AUDIO;
    };
    audioRef.current = audio;
    return () => {
      audio.pause();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (play && !muted) {
      audio.volume = 0.2;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [play, muted]);

  return null;
}
