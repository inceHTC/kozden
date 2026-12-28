"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dish } from "@/data/site";
import styles from "./MenuList.module.css";

type Item = Dish & { image?: string };
type Props = { categories: { id: string; name: string }[]; items: Item[] };

const tl = (n: number) => `₺${n.toLocaleString("tr-TR")}`;

// Kategorili menü: yapışkan sekmeler (kaydırdıkça aktif kategori), iki sütunlu fotoğraflı ürün listesi.
export default function MenuList({ categories, items }: Props) {
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(categories[0]?.id);

  // Ekranın üst kısmına giren kategori aktif sekme olur
  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(`menu-${c.id}`))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.replace("menu-", ""));
      },
      { rootMargin: "-200px 0px -60% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [categories]);

  // Telefonda aktif sekmeyi yatay şeritte görünür tut
  useEffect(() => {
    const bar = tabs.current;
    const el = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!bar || !el) return;
    bar.scrollTo({ left: el.offsetLeft - bar.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className={styles.menu}>
      <nav className={styles.tabsWrap} aria-label="Menü kategorileri">
        <div ref={tabs} className={styles.tabs}>
          {categories.map((c) => (
            <a key={c.id} data-id={c.id} href={`#menu-${c.id}`}
              className={`${styles.tab} ${active === c.id ? styles.tabActive : ""}`}
              aria-current={active === c.id ? "true" : undefined}>
              {c.name}
            </a>
          ))}
        </div>
      </nav>

      {categories.map((c) => {
        const group = items.filter((d) => d.category === c.id);
        return (
          <section key={c.id} id={`menu-${c.id}`} className={styles.cat} aria-labelledby={`h-${c.id}`}>
            <header className={styles.catHead} data-reveal>
              <h3 id={`h-${c.id}`}>{c.name}</h3>
              <span>{group.length} çeşit</span>
            </header>

            <ul className={styles.grid}>
              {group.map((d) => (
                <li key={d.slug} className={styles.item} data-reveal>
                  <div className={styles.media}>
                    {d.image ? (
                      <Image src={d.image} alt={d.name} fill sizes="(max-width: 900px) 96px, 128px" />
                    ) : (
                      <svg className={styles.ph} viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2c1 3.5 4.5 5.6 4.5 10a4.5 4.5 0 0 1-9 0c0-2 1-3.4 2-4.5.2 1.6 1 2.6 2 3 0-3 .5-5.6.5-8.5Z" />
                      </svg>
                    )}
                  </div>
                  <div className={styles.info}>
                    <div className={styles.line}>
                      <h4 className={styles.name}>{d.name}</h4>
                      <span className={styles.leader} aria-hidden="true" />
                      <span className={styles.price}>{tl(d.price)}</span>
                    </div>
                    <p className={styles.desc}>{d.desc}</p>
                    {d.tag && <span className={styles.tag}>{d.tag}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
