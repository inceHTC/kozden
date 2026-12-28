"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Lenis yumuşak kaydırma + GSAP ScrollTrigger senkronu + [data-reveal] giriş animasyonları
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    const raf = (t: number) => lenis?.raf(t * 1000);

    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    // Kaydırma kilidi: hero "koz:lock" olayıyla açıp kapatır.
    // Kilitliyken aşağı kaydırma denemesi not edilir; kilit video bitince { on:false, glide:true }
    // ile açılırsa ve kullanıcı aşağı inmek istemişse sayfa yavaşça bir sonraki bölüme süzülür.
    const downKeys = new Set([" ", "PageDown", "ArrowDown", "End"]);
    const allKeys = new Set([...downKeys, "PageUp", "ArrowUp", "Home"]);
    let wantsDown = false;
    let touchY = 0;
    // ilk aşağı kaydırma denemesi hero'ya bildirilir (kilidi kısaltmak için)
    const markDown = () => { if (!wantsDown) { wantsDown = true; window.dispatchEvent(new Event("koz:wants-down")); } };
    const onWheel = (e: WheelEvent) => { e.preventDefault(); if (e.deltaY > 0) markDown(); };
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0]?.clientY ?? 0; };
    const onTouchMove = (e: TouchEvent) => { e.preventDefault(); if (touchY - (e.touches[0]?.clientY ?? 0) > 12) markDown(); };
    const onKey = (e: KeyboardEvent) => { if (allKeys.has(e.key)) { e.preventDefault(); if (downKeys.has(e.key)) markDown(); } };
    const glideDown = () => {
      const hero = document.getElementById("hero");
      const target = (hero?.nextElementSibling as HTMLElement | null) ?? null;
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { duration: 2.4, easing: (x) => 1 - Math.pow(1 - x, 3) });
      else target.scrollIntoView({ behavior: "smooth" });
    };
    const onLock = (e: Event) => {
      const d = (e as CustomEvent<boolean | { on: boolean; glide?: boolean }>).detail;
      const on = typeof d === "boolean" ? d : d.on;
      const glide = typeof d === "object" && !!d.glide;
      document.documentElement.style.overflow = on ? "hidden" : "";
      if (on) {
        wantsDown = false;
        lenis?.stop();
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("keydown", onKey);
      } else {
        lenis?.start();
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKey);
        if (glide && wantsDown) requestAnimationFrame(glideDown);
        wantsDown = false;
      }
    };
    window.addEventListener("koz:lock", onLock);

    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: el.parentElement, scrub: true },
        });
      });
    });

    return () => {
      window.removeEventListener("koz:lock", onLock);
      onLock(new CustomEvent("koz:lock", { detail: false }));
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return null;
}
