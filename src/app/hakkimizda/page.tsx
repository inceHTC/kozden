import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import StoryVideo from "@/components/StoryVideo";
import { Footer, MobileBar } from "@/components/Sections";
import { about, business } from "@/data/site";
import { findImage, findVideo } from "@/lib/assets";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${business.name}: meşe kömürü ocağında pişen döner, günlük lavaş ve kısa bir menü.`,
};

export default function About() {
  const video = findVideo("ocak");
  const cover = findImage("ocak");
  return (
    <>
      <Nav />
      <main id="top">
        {/* Sayfa başlığı */}
        <section className={styles.hero}>
          {cover && <Image src={cover} alt="" fill preload sizes="100vw" className={styles.heroImg} />}
          <div className={styles.heroShade} />
          <div className={`wrap ${styles.heroInner}`}>
            <p className="kicker">Hakkımızda</p>
            <h1 className="h1">{about.title}</h1>
            <p className={styles.heroLead}>{about.lead}</p>
          </div>
        </section>

        {/* Hikâye */}
        <section className="section">
          <div className={`wrap ${styles.storyGrid}`}>
            <div className={styles.storyBody}>
              <p className="kicker" data-reveal>Hikâyemiz</p>
              <h2 className="h2" data-reveal>{business.since}&apos;den beri aynı ocağın başında</h2>
              {about.story.map((t, i) => <p key={i} className={styles.text} data-reveal>{t}</p>)}
            </div>
            <div className={styles.storyMedia} data-reveal>
              {video && <StoryVideo src={video} poster="/video/ocak-poster.jpg" className={styles.video} />}
            </div>
          </div>
        </section>

        {/* Değerler */}
        <section className={`section ${styles.values}`} aria-labelledby="values-title">
          <div className="wrap">
            <header className="head">
              <p className="kicker" data-reveal>Değerlerimiz</p>
              <h2 id="values-title" className="h2" data-reveal>Bizi biz yapan üç şey</h2>
            </header>
            <ol className={styles.valueGrid}>
              {about.values.map((v, i) => (
                <li key={v.title} className={styles.value} data-reveal>
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{v.title}</h3>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Galeri */}
        <section className="section" aria-labelledby="gallery-title">
          <div className="wrap">
            <header className="head">
              <p className="kicker" data-reveal>Mutfağımızdan</p>
              <h2 id="gallery-title" className="h2" data-reveal>Ocaktan kareler</h2>
            </header>
            <div className={styles.gallery}>
              {about.gallery.map((src, i) => (
                <div key={src} className={`${styles.shot} ${styles[`s${i}`]}`} data-reveal>
                  <Image src={src} alt="" fill sizes="(max-width: 800px) 50vw, 33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Davet */}
        <section className={styles.cta}>
          <div className={`wrap ${styles.ctaInner}`}>
            <div>
              <h2 className="h2">Sizi ocağımıza bekliyoruz</h2>
              <p className={styles.ctaText}>{business.address[0]}, {business.address[1]}</p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/#rezervasyon" className="btn">Rezervasyon yap</Link>
              <Link href="/#menu" className="btn btn--line">Menüyü gör</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar base="/" />
    </>
  );
}
