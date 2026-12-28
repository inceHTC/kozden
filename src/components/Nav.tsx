"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { business } from "@/data/site";
import { PhoneIcon } from "./Icons";
import styles from "./Nav.module.css";

const LINKS = [
  { href: "#menu", label: "Menü" },
  { href: "#hikaye", label: "Hikâye" },
  { href: "#ziyaret", label: "Ziyaret" },
];

// Video üzerindeyken şeffaf; videodan sonra kömür rengi zemine geçer
export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: "#hero",
      start: "20% top", // hero'nun beşte biri geçilince koyu zemin
      onEnter: () => setSolid(true),
      onLeaveBack: () => setSolid(false),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`${styles.nav} ${solid || open ? styles.solid : ""} ${open ? styles.open : ""}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo} aria-label={`${business.name} ana sayfa`}>
          <Image src="/images/logo-gold.png" alt={business.name} width={1200} height={752} sizes="96px" preload />
        </a>

        <nav className={styles.links} aria-label="Ana menü">
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>

        <div className={styles.right}>
          <a href={business.phoneHref} className={styles.phone}>
            <PhoneIcon /> <span>{business.phoneDisplay}</span>
          </a>
          <a href={business.phoneHref} className={`btn ${styles.order}`}>Sipariş ver</a>
          <button className={styles.burger} aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </div>

      <div className={styles.sheet} aria-hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{l.label}</a>
        ))}
        <a href={business.phoneHref} className="btn" tabIndex={open ? 0 : -1}>
          <PhoneIcon /> {business.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
