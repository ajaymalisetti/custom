# Futuristic Romantic Interactive Website

A cinematic, emotional website with an AI-themed romantic narrative. Built with Next.js, Framer Motion, and the Web Speech API.

## Features

- **Fullscreen Intro Loader** – Dark futuristic background with particles, scanning effect, and animated text sequence
- **Voice Intro** – Web Speech API narration with soft, calm delivery
- **Photo Showcase** – Floating cards with hover glow and subtle animations
- **Typing Effect** – Special message with animated text
- **Interactive Moment** – Button reveal for a heartfelt message
- **Final Screen** – Cinematic fade with ambient music
- **Controls** – Skip intro, mute/unmute toggle

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Adding Your Content

### Photos
Edit `src/app/page.tsx` and pass custom photos to `PhotoShowcase`:

```tsx
<PhotoShowcase photos={["/your-photo-1.jpg", "/your-photo-2.jpg"]} />
```

Place images in the `public` folder.

### Ambient Music
Add `ambient.mp3` to the `public` folder for background music on the final screen. Use a soft, low-volume track (20% volume in code).

### Voice Text
Edit `VOICE_TEXT` in `src/components/VoiceIntro.tsx` to customize the narration.

## Tech Stack

- Next.js 14
- React 18
- Framer Motion
- Tailwind CSS
- Web Speech API
