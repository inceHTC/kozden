"use client";

import { useEffect, useRef } from "react";
import { business, heroLines } from "@/data/site";
import { todayHours } from "@/lib/hours";
import OpenStatus from "../OpenStatus";
import { ArrowIcon, PinIcon } from "../Icons";
import styles from "./Hero.module.css";

type Props = { videoSrc?: string; mobileVideoSrc?: string };

/** Oynatma hızı (1 = normal) */
const SPEED = 1.2; // ~16 sn'lik tur: ağır çekim doğal görünür, kullanıcı sıkılmaz
/** Döngü dönüşünde kararma süresi (video saniyesi) */
const FADE = 0.7;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// "Közde pişer." -> kelimeler ve harfler (sıra numarasıyla; Türkçe harfler tek karakter kalır)
function splitChars(title: string) {
  let c = 0;
  return title.split(" ").map((w) => Array.from(w).map((ch) => ({ ch, c: c++ })));
}

// Hero: tek ekran, video kendi kendine yavaşça döngüde oynar. Solda videodaki ana eşlik eden tek bir cümle;
// altta video boyunca sabit bilgi şeridi (açık mı, saatler, semt, menü, sipariş).
export default function Hero({ videoSrc, mobileVideoSrc }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = video.current, sec = section.current, cp = copy.current, cv = fx.current;
    if (!v || !sec || !cp || !cv) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hoursRef.current) hoursRef.current.textContent = `Bugün ${todayHours(business.schedule)}`;

    // ---------- Video: kendi kendine, yavaş ve döngüde oynar ----------
    // Cümleler videonun zamanına bağlıdır (heroLines from/to = videonun oranı)
    const showK = 1;
    const play = () => { v.playbackRate = SPEED; if (!reduced) v.play().catch(() => {}); };
    if (v.readyState >= 2) play();
    else v.addEventListener("loadeddata", play, { once: true });

    // ---------- Cümleler ----------
    // Önceki sürümlerden ya da anlık güncellemeden kalan satır içi stilleri temizle
    // (aksi hâlde kelime opacity:0'da kalır, harfler görünmez kutuda canlanır)
    cp.style.opacity = "";
    cp.querySelectorAll<HTMLElement>("[data-beat], [data-beat] *").forEach((el) => {
      el.style.removeProperty("opacity"); el.style.removeProperty("transform"); el.style.removeProperty("filter");
    });
    const beats = [...cp.querySelectorAll<HTMLElement>("[data-beat]")].map((el, i) => ({
      el,
      words: [...el.querySelectorAll<HTMLElement>("[data-w]")],
      ...heroLines[i],
      vis: 0,
    }));
    // ---------- Kaydırma kilidi: açılışta kısa süre sayfa aşağı kaymaz ----------
    let locked = false;
    const setLock = (on: boolean, glide = false) => { locked = on; window.dispatchEvent(new CustomEvent("koz:lock", { detail: { on, glide } })); };
    function unlock() { if (locked) setLock(false); }
    // video bitti: kilidi aç, kullanıcı aşağı inmek istemişse yavaşça sonraki bölüme süzül
    const finish = () => { if (locked) setLock(false, true); };
    // Her açılışta videodan başla: tarayıcının kaldığı yeri geri yüklemesini kapat.
    // Yalnızca başka bir bölüme giden bağlantıyla gelindiyse (#menu, #ziyaret...) oraya git ve kilitleme.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const deepLink = !!location.hash && !["#top", "#hero"].includes(location.hash);
    if (!deepLink) {
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      window.scrollTo(0, 0);
      if (!reduced) setLock(true);
    }
    // bir bağlantıya tıklanırsa (Menüyü gör, Sipariş ver...) kilit hemen açılır
    const onClick = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) unlock(); };
    document.addEventListener("click", onClick, true);
    // Kısa ve akıllı kilit:
    // - kullanıcı aşağı kaydırmaya çalışırsa ~1 sn sonra (açılıştan en az MIN_LOCK sonra) yumuşakça aşağı iner
    // - hiç denemezse kilit MAX_LOCK sonunda sessizce açılır (sayfa kendiliğinden inmez)
    const MIN_LOCK = 4000, GRACE = 1000, MAX_LOCK = 10000;
    const lockedAt = performance.now();
    let glideTimer = 0;
    const onWantsDown = () => {
      if (!locked || glideTimer) return;
      const wait = Math.max(GRACE, MIN_LOCK - (performance.now() - lockedAt));
      glideTimer = window.setTimeout(finish, wait);
    };
    window.addEventListener("koz:wants-down", onWantsDown);
    const failsafe = window.setTimeout(unlock, MAX_LOCK);
    // video döngüde olduğu için "ended" gelmez: sona yaklaşınca ya da başa dönünce kilidi aç
    let lastT = 0;
    const onTime = () => {
      if (!v.duration) return;
      if (v.currentTime >= v.duration - 0.35 || v.currentTime + 1 < lastT) finish();
      lastT = v.currentTime;
    };
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("error", unlock);

    // Video o cümlenin aralığına girince .in (harf harf giriş), çıkınca .out (yukarı süzülüp çözülme)
    let active = -1;
    const timers: number[] = [];
    const drawText = (p: number) => {
      let idx = beats.findIndex((b) => p >= b.from && p < b.to);
      if (idx < 0) idx = beats.length - 1;
      if (idx !== active) {
        if (active >= 0) {
          const prev = beats[active].el;
          prev.classList.remove(styles.in);
          prev.classList.add(styles.out);
        }
        const next = beats[idx];
        next.el.classList.remove(styles.out);
        void next.el.offsetWidth; // animasyonu baştan başlat
        next.el.classList.add(styles.in);
        // harfler yerine oturunca üstüne tuz ve baharat serpilir
        timers.push(window.setTimeout(() => sprinkle(next.words, 150), 1000));
        active = idx;
      }
      // duman yoğunluğu: etkin cümleye yumuşak geçiş
      for (const [i, b] of beats.entries()) b.vis += ((i === active ? 1 : 0) - b.vis) * 0.08;
    };

    // ---------- Efekt katmanı: duman + tuz/baharat ----------
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0;
    const resize = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    resize();
    window.addEventListener("resize", resize);

    type Puff = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; seed: number };
    const puffs: Puff[] = [];
    let puffAcc = 0;

    type Grain = { x: number; y: number; vx: number; vy: number; land: number; rot: number; vr: number; s: number; c: string; kind: number; t: number; rest: number; landed: boolean };
    const grains: Grain[] = [];
    const SPICE = [
      { w: 46, c: ["#f8f5ee", "#ece6da", "#ffffff"], s: [1.4, 2.4], kind: 0 }, // tuz
      { w: 28, c: ["#5f7d2e", "#7a9a3c", "#4a6524"], s: [1.6, 3.2], kind: 1 }, // kurutulmuş kekik / nane
      { w: 16, c: ["#2b2420", "#3a312b"], s: [1.1, 1.9], kind: 2 },            // karabiber
      { w: 10, c: ["#3d4f22", "#33441c"], s: [1.0, 1.7], kind: 2 },            // koyu yeşil (maydanoz)
    ];
    const pick = () => { let r = Math.random() * 100; for (const s of SPICE) if ((r -= s.w) <= 0) return s; return SPICE[0]; };
    let queue: { words: HTMLElement[]; total: number; done: number; t: number }[] = [];
    function sprinkle(words: HTMLElement[], n: number) { if (!reduced && words.length) queue.push({ words, total: n, done: 0, t: 0 }); }

    const wordsRect = (ws: HTMLElement[], base: DOMRect) => {
      const rs = ws.map((w) => w.getBoundingClientRect());
      const l = Math.min(...rs.map((r) => r.left)), r = Math.max(...rs.map((r) => r.right));
      const t = Math.min(...rs.map((r) => r.top)), b = Math.max(...rs.map((r) => r.bottom));
      return { left: l - base.left, top: t - base.top, width: r - l, height: b - t };
    };

    const drawFx = (dt: number, now: number) => {
      const base = cv.getBoundingClientRect();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // duman: yalnızca ilk cümleden (Közde pişer) ince buhar
      for (const b of beats) {
        const k = b.smoke ? b.vis * showK : 0;
        if (k < 0.03 || reduced) continue;
        const r = wordsRect(b.words, base);
        puffAcc += dt * 7 * k;
        while (puffAcc > 1) {
          puffAcc -= 1;
          puffs.push({ x: r.left + r.width * (0.08 + Math.random() * 0.75), y: r.top + r.height * 0.2,
            vx: (Math.random() - 0.5) * 8, vy: -(34 + Math.random() * 30), r: 10 + Math.random() * 8,
            life: 0, max: 3.8 + Math.random() * 2.4, seed: Math.random() * 10 });
        }
      }
      ctx.globalCompositeOperation = "screen";
      for (let i = puffs.length - 1; i >= 0; i--) {
        const q = puffs[i];
        q.life += dt;
        if (q.life > q.max) { puffs.splice(i, 1); continue; }
        const k = q.life / q.max;
        q.x += (q.vx + Math.sin(now / 900 + q.seed + k * 3) * 22 * k) * dt;
        q.y += q.vy * dt;
        const rad = q.r * (1 + k * 6);
        const a = Math.pow(Math.sin(k * Math.PI), 2) * Math.min(1, k * 4) * 0.075 * showK;
        const g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad);
        g.addColorStop(0, `rgba(245,238,228,${a})`);
        g.addColorStop(1, "rgba(245,238,228,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // tuz ve baharat: tutam tutam düşer, harflere konar, solar
      queue = queue.filter((q) => {
        q.t += dt;
        const r = wordsRect(q.words, base);
        const want = Math.floor(q.total * Math.min(1, q.t / 1.0));
        while (q.done < want && grains.length < 900) {
          const sp = pick();
          grains.push({
            x: r.left + r.width * (0.04 + Math.random() * 0.92), y: r.top - 30 - Math.random() * 140,
            vx: (Math.random() - 0.5) * 30, vy: 60 + Math.random() * 120,
            land: r.top + r.height * (0.18 + Math.random() * 0.62),
            rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 14,
            s: sp.s[0] + Math.random() * (sp.s[1] - sp.s[0]), c: sp.c[Math.floor(Math.random() * sp.c.length)], kind: sp.kind,
            t: 0, rest: 0.9 + Math.random() * 1.1, landed: false,
          });
          q.done++;
        }
        return q.done < q.total && q.t < 2;
      });
      for (let i = grains.length - 1; i >= 0; i--) {
        const g = grains[i];
        if (!g.landed) {
          g.vy += 1100 * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.rot += g.vr * dt;
          if (g.y >= g.land) { g.y = g.land; g.landed = true; }
        } else if ((g.t += dt) > g.rest + 0.7) { grains.splice(i, 1); continue; }
        const a = (g.landed ? 1 - clamp((g.t - g.rest) / 0.7) : 1) * showK;
        if (a <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = a; ctx.translate(g.x, g.y); ctx.rotate(g.rot); ctx.fillStyle = g.c;
        if (g.kind === 0) ctx.fillRect(-g.s / 2, -g.s / 2, g.s, g.s);
        else if (g.kind === 1) { ctx.beginPath(); ctx.ellipse(0, 0, g.s, g.s * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.beginPath(); ctx.arc(0, 0, g.s * 0.6, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
    };

    // ---------- Ana döngü ----------
    let raf = 0, last = performance.now(), visible = true;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (v.duration) {
        const p = v.currentTime / v.duration;
        drawText(p);
        // döngü dönüşünde kısa kararma: dürümden dönere geçiş sert görünmez
        if (veil.current) {
          const left = v.duration - v.currentTime;
          const k = left < FADE ? 1 - left / FADE : v.currentTime < FADE ? 1 - v.currentTime / FADE : 0;
          veil.current.style.opacity = k.toFixed(3);
        }
      } else drawText(0);

      if (visible) drawFx(dt, now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // görünmüyorken durdur (pil/CPU)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play(); else v.pause();
    });
    io.observe(sec);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); timers.forEach(clearTimeout);
      clearTimeout(failsafe); clearTimeout(glideTimer); window.removeEventListener("koz:wants-down", onWantsDown);
      document.removeEventListener("click", onClick, true); v.removeEventListener("error", unlock);
      v.removeEventListener("timeupdate", onTime);
      unlock();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={section} id="hero" className={styles.hero} aria-label="Közde pişen döner">
      <div className={styles.pin}>
        <video ref={video} className={styles.media} muted playsInline autoPlay loop preload="auto" aria-hidden="true">
          {mobileVideoSrc && <source src={mobileVideoSrc} type="video/mp4" media="(max-width: 900px)" />}
          {videoSrc && <source src={videoSrc} type="video/mp4" />}
        </video>
        <div ref={veil} className={styles.veil} />
        <div className={styles.shade} />
        <canvas ref={fx} className={styles.fx} aria-hidden="true" />

        <div className={styles.inner}>
          <h1 className={styles.srOnly}>{business.name}: {business.tagline}, {business.district}</h1>
          <div ref={copy} className={styles.copy}>
            {heroLines.map((l, i) => (
              <div key={i} data-beat className={styles.beat}>
                <p className={styles.line} aria-label={l.title}>
                  {splitChars(l.title).map((w, j) => (
                    <span key={j} data-w className={styles.word} aria-hidden="true">
                      {w.map(({ ch, c }) => (
                        <span key={c} className={styles.ch} style={{ "--c": c } as React.CSSProperties}>{ch}</span>
                      ))}
                    </span>
                  ))}
                </p>
                <span className={styles.rule} aria-hidden="true" />
                <p className={styles.sub}>{l.sub}</p>
              </div>
            ))}
          </div>

          {/* Video boyunca sabit bilgi şeridi */}
          <div className={styles.bar}>
            <div className={styles.facts}>
              <OpenStatus tone="dark" />
              <span className={styles.dot} aria-hidden="true" />
              <span ref={hoursRef} className={styles.fact}>&nbsp;</span>
              <span className={`${styles.dot} ${styles.optional}`} aria-hidden="true" />
              <span className={`${styles.fact} ${styles.optional}`}><PinIcon /> {business.district}</span>
            </div>
            <div className={styles.actions}>
              <a href="#menu" className="btn btn--line-light">Menüyü gör</a>
              <a href={business.phoneHref} className="btn">Sipariş ver <ArrowIcon /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
