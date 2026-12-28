// Leonardo'dan indirilen klipleri birleştirip scroll ile sarılabilir hâle getirir.
//
//   1) Klipleri public/raw/ içine sırayla koy: 1.mp4, 2.mp4, 3.mp4 ...
//      (mobil için ayrı dikey klipler varsa: m1.mp4, m2.mp4 ...)
//   2) npm run video
//
// Çıktı: public/video/story.mp4 (ve varsa story-mobile.mp4)
// 720p, her 6 karede bir anahtar kare (-g 6): kaydırmada akıcı, dosya küçük (~0,6 MB/sn).

import { execFileSync } from "node:child_process";
import { readdirSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const raw = path.join(root, "public", "raw");
const out = path.join(root, "public", "video");
mkdirSync(out, { recursive: true });

const files = readdirSync(raw).filter((f) => f.toLowerCase().endsWith(".mp4"));
const byNum = (a, b) => parseInt(a.replace(/\D/g, ""), 10) - parseInt(b.replace(/\D/g, ""), 10);
const desktop = files.filter((f) => /^\d+\.mp4$/i.test(f)).sort(byNum);
const mobile = files.filter((f) => /^m\d+\.mp4$/i.test(f)).sort(byNum);

const FADE = 0.5; // klipler arası çapraz geçiş (sn); kareler zaten eşleşiyorsa fark edilmez

const duration = (f) => parseFloat(execFileSync("ffprobe", [
  "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(raw, f),
]).toString());

function build(list, target, w, h) {
  if (!list.length) return false;
  const inputs = list.flatMap((f) => ["-i", path.join(raw, f)]);
  const durs = list.map(duration);
  let filter = "";
  list.forEach((_, i) => {
    filter += `[${i}:v]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},fps=24,setsar=1,settb=AVTB[v${i}];`;
  });
  // xfade zinciri: her geçiş bir öncekinin sonundan FADE kadar önce başlar
  let prev = "v0", offset = 0;
  const bounds = [];
  for (let i = 1; i < list.length; i++) {
    offset += durs[i - 1] - FADE;
    bounds.push(offset + FADE / 2);
    const label = i === list.length - 1 ? "out" : `x${i}`;
    filter += `[${prev}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${offset.toFixed(3)}[${label}];`;
    prev = label;
  }
  if (list.length === 1) filter += `[v0]null[out];`;
  filter = filter.replace(/;$/, "");
  const total = durs.reduce((a, b) => a + b, 0) - FADE * (list.length - 1);

  // Sitenin metin zamanlaması için klip sınırlarını kaydet (0..1)
  writeFileSync(path.join(out, target.replace(".mp4", ".json")), JSON.stringify({
    clips: list.length,
    bounds: bounds.map((b) => +(b / total).toFixed(4)),
  }));
  execFileSync("ffmpeg", [
    "-v", "error", "-y", ...inputs,
    "-filter_complex", filter, "-map", "[out]", "-an",
    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-g", "6",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    path.join(out, target),
  ], { stdio: "inherit" });
  console.log(`✓ public/video/${target}  (${list.join(" + ")})`);
  return true;
}

const a = build(desktop, "story.mp4", 1280, 720);
const b = build(mobile, "story-mobile.mp4", 720, 1280);
if (!a && !b) console.log("public/raw/ içinde 1.mp4, 2.mp4 ... bulunamadı.");

// Hero'dan sonraki ikinci video: yalnızca 1. klip (kendi kendine oynar, döngüde)
if (desktop[0]) {
  const first = path.join(raw, desktop[0]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", first, "-vf", "scale=1280:720,fps=24", "-an",
    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    path.join(out, "ocak.mp4")], { stdio: "inherit" });
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", "0.3", "-i", first, "-frames:v", "1", "-vf", "scale=1280:-1",
    "-q:v", "4", path.join(out, "ocak-poster.jpg")], { stdio: "inherit" });
  console.log(`✓ public/video/ocak.mp4  (${desktop[0]})`);
}
