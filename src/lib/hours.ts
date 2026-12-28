// "Şu an açık mı?" hesabı. Gece yarısını geçen kapanışları (ör. 11:00–01:00) destekler.

export type Slot = { day: number; open: string; close: string }; // day: 0 = Pazar

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export type Status = { open: boolean; label: string; detail: string };

export function getStatus(schedule: Slot[], now = new Date()): Status {
  const day = now.getDay();
  const min = now.getHours() * 60 + now.getMinutes();
  const slot = (d: number) => schedule.find((s) => s.day === ((d + 7) % 7));

  // Dünün gece yarısını geçen vardiyası hâlâ sürüyor mu?
  const y = slot(day - 1);
  if (y && toMin(y.close) <= toMin(y.open) && min < toMin(y.close)) {
    return { open: true, label: "Şu an açık", detail: `${y.close}'e kadar` };
  }

  const t = slot(day);
  if (t) {
    const o = toMin(t.open), c = toMin(t.close);
    const overnight = c <= o;
    if (min >= o && (overnight || min < c)) {
      return { open: true, label: "Şu an açık", detail: `${t.close}'e kadar` };
    }
    if (min < o) return { open: false, label: "Şu an kapalı", detail: `Bugün ${t.open}'de açılır` };
  }

  // Sonraki açılış günü
  for (let i = 1; i <= 7; i++) {
    const n = slot(day + i);
    if (n) return { open: false, label: "Şu an kapalı", detail: `${i === 1 ? "Yarın" : DAYS[(day + i) % 7]} ${n.open}'de açılır` };
  }
  return { open: false, label: "Şu an kapalı", detail: "" };
}

export const DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

/** Bugünün çalışma saatleri, ör. "11:00 – 23:00" */
export function todayHours(schedule: Slot[], now = new Date()) {
  const t = schedule.find((s) => s.day === now.getDay());
  return t ? `${t.open} – ${t.close}` : "Kapalı";
}

/**
 * Rezervasyon saatleri: seçilen günün açılışından (kapanış - lastSeating) dakikasına kadar, step aralıkla.
 * Gece yarısını geçen kapanış (ör. 01:00) desteklenir; bugün için şimdiden minNotice dakika sonrası.
 */
export function getSlots(
  schedule: Slot[], date: Date,
  rules: { slotMinutes: number; lastSeating: number; minNotice: number },
  now = new Date(),
): string[] {
  const s = schedule.find((x) => x.day === date.getDay());
  if (!s) return [];
  const open = toMin(s.open);
  let close = toMin(s.close);
  if (close <= open) close += 24 * 60; // gece yarısını geçiyor
  const last = close - rules.lastSeating;
  const sameDay = date.toDateString() === now.toDateString();
  const earliest = sameDay ? now.getHours() * 60 + now.getMinutes() + rules.minNotice : -1;
  const out: string[] = [];
  for (let m = open; m <= last; m += rules.slotMinutes) {
    if (m < earliest) continue;
    const mm = m % (24 * 60);
    out.push(`${String(Math.floor(mm / 60)).padStart(2, "0")}:${String(mm % 60).padStart(2, "0")}`);
  }
  return out;
}
