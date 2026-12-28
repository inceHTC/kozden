import "server-only";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const pub = path.join(process.cwd(), "public");

// public klasöründe dosya varsa site yolunu döndürür (derleme anında kontrol edilir)
function find(dir: string, name: string, exts: string[]) {
  for (const ext of exts) {
    const rel = `/${dir}/${name}.${ext}`;
    if (existsSync(path.join(pub, rel))) return rel;
  }
  return undefined;
}

export const findImage = (name: string) => find("images", name, ["webp", "png", "jpg", "jpeg", "avif"]);
export const findVideo = (name: string) => find("video", name, ["mp4"]);

// npm run video'nun yazdığı klip sınırları
export function videoBounds(name: string): number[] | undefined {
  try {
    const json = JSON.parse(readFileSync(path.join(pub, "video", `${name}.json`), "utf8"));
    return Array.isArray(json.bounds) ? json.bounds : undefined;
  } catch {
    return undefined;
  }
}
