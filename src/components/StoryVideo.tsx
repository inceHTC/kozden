"use client";

import { useEffect, useRef } from "react";

const SPEED = 1;
const FADE = 0.5;

// Hikâye bölümündeki çerçeveli video: ekrana girince kendi kendine döngüde oynar, çıkınca durur.
export default function StoryVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = video.current, el = box.current;
    if (!v || !el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced) { v.playbackRate = SPEED; v.play().catch(() => {}); }
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(el);

    // döngü noktasında kısa kararma: sondan başa geçiş sert görünmez
    let raf = 0;
    const tick = () => {
      if (v.duration && veil.current) {
        const left = v.duration - v.currentTime;
        const k = left < FADE ? 1 - left / FADE : v.currentTime < FADE ? 1 - v.currentTime / FADE : 0;
        veil.current.style.opacity = k.toFixed(3);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={box} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <video ref={video} src={src} poster={poster} muted playsInline loop preload="metadata" aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "68% 50%" }} />
      <div ref={veil} style={{ position: "absolute", inset: 0, background: "var(--ink)", opacity: 0, pointerEvents: "none" }} />
    </div>
  );
}
