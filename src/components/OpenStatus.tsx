"use client";

import { useEffect, useState } from "react";
import { business } from "@/data/site";
import { getStatus, type Status } from "@/lib/hours";
import styles from "./OpenStatus.module.css";

// "Şu an açık · 23:00'e kadar". Ziyaretçinin saatine göre tarayıcıda hesaplanır, dakikada bir yenilenir.
export default function OpenStatus({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  const [s, setS] = useState<Status | null>(null);
  useEffect(() => {
    const update = () => setS(getStatus(business.schedule));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <span className={`${styles.status} ${styles[tone]} ${s?.open ? styles.open : styles.closed}`} aria-live="polite">
      <i aria-hidden="true" />
      {s ? (
        <>
          <b>{s.label}</b>
          {!compact && s.detail && <span> · {s.detail}</span>}
        </>
      ) : (
        <b>&nbsp;</b>
      )}
    </span>
  );
}
