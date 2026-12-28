"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { business, reservation as R } from "@/data/site";
import { getSlots } from "@/lib/hours";
import { PhoneIcon } from "./Icons";
import styles from "./Reservation.module.css";

const DAY_SHORT = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const fullDate = (d: Date) => d.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });

// 05xx xxx xx xx biçimi
const formatPhone = (raw: string) => {
  const d = raw.replace(/\D/g, "").replace(/^90/, "").replace(/^(?!0)/, "0").slice(0, 11);
  return [d.slice(0, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)].filter(Boolean).join(" ");
};
const phoneOk = (p: string) => /^05\d{9}$/.test(p.replace(/\s/g, ""));

const noop = () => () => {};

type Errors = Partial<Record<"time" | "name" | "phone" | "consent", string>>;

// Rezervasyon formu: tarih (14 gün) → saat (çalışma saatlerine göre) → kişi → iletişim.
// Gönderince restoranın WhatsApp hattına hazır bir talep mesajı açılır.
export default function Reservation() {
  // Saat ziyaretçinin tarayıcısından gelir: sunucuda takvim çizilmez (hidrasyon uyumsuzluğu olmaz)
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const now = useMemo(() => (mounted ? new Date() : null), [mounted]);
  const [picked, setPicked] = useState<number | null>(null);
  const [time, setTime] = useState("");
  const [party, setParty] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null); // gönderilen WhatsApp bağlantısı
  const [toast, setToast] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number>(0);

  // başarı kartı görünür olsun: form uzun, kart küçülünce kullanıcı boşlukta kalmasın
  useEffect(() => {
    if (!sent || !doneRef.current) return;
    const top = doneRef.current.getBoundingClientRect().top + window.scrollY - 170; // menü + bildirim payı
    window.scrollTo({ top, behavior: "smooth" });
    doneRef.current.focus({ preventScroll: true });
  }, [sent]);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const days = useMemo(() => {
    if (!now) return [];
    return Array.from({ length: R.daysAhead }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      return { date: d, slots: getSlots(business.schedule, d, R, now) };
    });
  }, [now]);

  // seçim yoksa (ya da bugün dolduysa) ilk uygun gün
  const firstOpen = Math.max(0, days.findIndex((d) => d.slots.length));
  const dayIdx = picked !== null && days[picked]?.slots.length ? picked : firstOpen;

  const day = days[dayIdx];
  const groups = useMemo(() => {
    const g: Record<string, string[]> = { "Öğle": [], "Akşam": [], "Gece": [] };
    for (const s of day?.slots ?? []) {
      const h = +s.slice(0, 2);
      (h < 5 ? g["Gece"] : h < 17 ? g["Öğle"] : g["Akşam"]).push(s);
    }
    return Object.entries(g).filter(([, v]) => v.length);
  }, [day]);

  const pickDay = (i: number) => { setPicked(i); setTime(""); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!time) err.time = "Lütfen bir saat seçin.";
    if (name.trim().length < 3) err.name = "Adınızı ve soyadınızı yazın.";
    if (!phoneOk(phone)) err.phone = "Geçerli bir cep telefonu girin (05xx xxx xx xx).";
    if (!consent) err.consent = "Devam etmek için onay vermeniz gerekiyor.";
    setErrors(err);
    if (Object.keys(err).length || !day) {
      document.querySelector<HTMLElement>(`[data-field="${Object.keys(err)[0]}"]`)?.focus();
      return;
    }
    const msg = [
      `Merhaba, ${business.name}'de rezervasyon yapmak istiyorum.`,
      ``,
      `Tarih: ${fullDate(day.date)}`,
      `Saat: ${time}`,
      `Kişi: ${party}`,
      `Ad Soyad: ${name.trim()}`,
      `Telefon: ${phone}`,
      note.trim() ? `Not: ${note.trim()}` : "",
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
    const href = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(msg)}`;
    setSent(href);
    setToast(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(false), 5000);
    window.open(href, "_blank", "noopener");
  };

  const toastEl = mounted && createPortal(
    <div className={`${styles.toast} ${toast ? styles.toastOn : ""}`} role="status" aria-live="polite">
      <span className={styles.toastIcon} aria-hidden="true">✓</span>
      <span><b>Rezervasyon talebiniz başarıyla oluşturuldu.</b> WhatsApp&apos;ta mesajı göndermeyi unutmayın.</span>
      <button type="button" aria-label="Bildirimi kapat" onClick={() => setToast(false)}>×</button>
    </div>,
    document.body,
  );

  if (sent && day) {
    const first = name.trim().split(/\s+/)[0];
    return (
      <>
        {toastEl}
        <div ref={doneRef} tabIndex={-1} className={styles.done} aria-labelledby="done-title">
          <svg className={styles.checkmark} viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="24" />
            <path d="M15 27l7 7 15-16" />
          </svg>
          <p className={styles.doneKicker}>Başarılı</p>
          <h3 id="done-title" className="h3">Rezervasyon talebiniz alındı!</h3>
          <p>Teşekkürler {first}. Talebiniz WhatsApp&apos;ta hazırlandı; mesajı gönderdiğinizde masanızı ayırıp onay mesajı ileteceğiz.</p>

          <dl className={styles.summary}>
            <div><dt>Tarih</dt><dd>{fullDate(day.date)}</dd></div>
            <div><dt>Saat</dt><dd>{time}</dd></div>
            <div><dt>Kişi</dt><dd>{party} kişi</dd></div>
            <div><dt>Ad Soyad</dt><dd>{name.trim()}</dd></div>
          </dl>

          <ol className={styles.next}>
            <li><span>1</span> WhatsApp&apos;ta açılan mesajı gönderin.</li>
            <li><span>2</span> Onay mesajımızla rezervasyonunuz kesinleşir.</li>
          </ol>

          <div className={styles.doneActions}>
            <a href={sent} target="_blank" rel="noopener noreferrer" className="btn">WhatsApp&apos;ı yeniden aç</a>
            <button type="button" className="btn btn--line" onClick={() => setSent(null)}>Bilgileri düzenle</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      {/* 1. Tarih */}
      <fieldset className={styles.step}>
        <legend><span>1</span> Tarih</legend>
        <div className={styles.days} role="radiogroup" aria-label="Tarih seçin">
          {days.map((d, i) => {
            const label = i === 0 ? "Bugün" : i === 1 ? "Yarın" : DAY_SHORT[d.date.getDay()];
            const full = !d.slots.length;
            return (
              <button key={i} type="button" role="radio" aria-checked={i === dayIdx} disabled={full}
                className={`${styles.day} ${i === dayIdx ? styles.on : ""}`} onClick={() => pickDay(i)}
                aria-label={`${fullDate(d.date)}${full ? ", uygun saat yok" : ""}`}>
                <small>{label}</small>
                <b>{d.date.getDate()}</b>
                <small>{MONTHS[d.date.getMonth()]}</small>
              </button>
            );
          })}
          {!days.length && <p className={styles.muted}>Takvim yükleniyor…</p>}
        </div>
      </fieldset>

      {/* 2. Saat */}
      <fieldset className={styles.step}>
        <legend><span>2</span> Saat {day && <em>{fullDate(day.date)}</em>}</legend>
        {groups.map(([g, list]) => (
          <div key={g} className={styles.slotGroup}>
            <p className={styles.groupLabel}>{g}</p>
            <div className={styles.slots} role="radiogroup" aria-label={`${g} saatleri`}>
              {list.map((s) => (
                <button key={s} type="button" role="radio" aria-checked={s === time} data-field={s === list[0] ? "time" : undefined}
                  className={`${styles.slot} ${s === time ? styles.on : ""}`}
                  onClick={() => { setTime(s); setErrors((x) => ({ ...x, time: undefined })); }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
        {errors.time && <p className={styles.error} role="alert">{errors.time}</p>}
      </fieldset>

      {/* 3. Kişi */}
      <fieldset className={styles.step}>
        <legend><span>3</span> Kişi sayısı</legend>
        <div className={styles.party}>
          <button type="button" aria-label="Bir kişi azalt" onClick={() => setParty((p) => Math.max(1, p - 1))} disabled={party <= 1}>−</button>
          <output aria-live="polite"><b>{party}</b> kişi</output>
          <button type="button" aria-label="Bir kişi artır" onClick={() => setParty((p) => Math.min(R.maxParty, p + 1))} disabled={party >= R.maxParty}>+</button>
        </div>
        <p className={styles.muted}>
          {R.maxParty} kişiden kalabalık gruplar için lütfen <a href={business.phoneHref}>bizi arayın</a>.
        </p>
      </fieldset>

      {/* 4. İletişim */}
      <fieldset className={styles.step}>
        <legend><span>4</span> İletişim bilgileri</legend>
        <div className={styles.fields}>
          <label className={styles.field}>
            <span>Ad Soyad</span>
            <input data-field="name" value={name} autoComplete="name" placeholder="Adınız ve soyadınız"
              aria-invalid={!!errors.name} onChange={(e) => { setName(e.target.value); setErrors((x) => ({ ...x, name: undefined })); }} />
            {errors.name && <small className={styles.error} role="alert">{errors.name}</small>}
          </label>
          <label className={styles.field}>
            <span>Cep telefonu</span>
            <input data-field="phone" value={phone} inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx"
              aria-invalid={!!errors.phone} onChange={(e) => { setPhone(formatPhone(e.target.value)); setErrors((x) => ({ ...x, phone: undefined })); }} />
            {errors.phone && <small className={styles.error} role="alert">{errors.phone}</small>}
          </label>
          <label className={`${styles.field} ${styles.wide}`}>
            <span>Not <i>(isteğe bağlı)</i></span>
            <textarea value={note} rows={3} maxLength={300} placeholder="Doğum günü, bebek sandalyesi, alerji vb."
              onChange={(e) => setNote(e.target.value)} />
          </label>
        </div>
        <label className={styles.consent}>
          <input type="checkbox" data-field="consent" checked={consent}
            onChange={(e) => { setConsent(e.target.checked); setErrors((x) => ({ ...x, consent: undefined })); }} />
          <span>Rezervasyon için ad ve telefon bilgilerimin {business.name} tarafından kullanılmasını onaylıyorum.</span>
        </label>
        {errors.consent && <p className={styles.error} role="alert">{errors.consent}</p>}
      </fieldset>

      <div className={styles.submitRow}>
        <div className={styles.recap} aria-live="polite">
          {day && time ? <><b>{fullDate(day.date)}</b>, {time} · {party} kişi</> : "Tarih ve saat seçin"}
        </div>
        <button type="submit" className="btn">Rezervasyon talebi gönder</button>
      </div>
      <p className={styles.fine}>
        Talebiniz WhatsApp üzerinden iletilir; rezervasyonunuz onay mesajımızla kesinleşir. Telefonla da ulaşabilirsiniz:{" "}
        <a href={business.phoneHref}><PhoneIcon /> {business.phoneDisplay}</a>
      </p>
    </form>
  );
}
