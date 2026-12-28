import Image from "next/image";
import MenuList from "./MenuList";
import OpenStatus from "./OpenStatus";
import StoryVideo from "./StoryVideo";
import Reservation from "./Reservation";
import { ArrowIcon, CalendarIcon, ClockIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";
import { business, categories, menu, signature, story } from "@/data/site";
import { findImage, findVideo } from "@/lib/assets";
import styles from "./sections.module.css";

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`;
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&z=16&output=embed`;
const tl = (n: number) => `₺${n.toLocaleString("tr-TR")}`;

/* ---------- Hızlı bilgi: videodan hemen sonra, en çok aranan üç bilgi ---------- */
export function QuickInfo() {
  return (
    <section className={styles.quick} aria-label="Hızlı bilgi">
      <div className={`wrap ${styles.quickGrid}`}>
        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={styles.quickItem}>
          <PinIcon className={styles.quickIcon} />
          <span>
            <b>{business.address[0]}</b>
            <small>{business.address[1]} · Yol tarifi al</small>
          </span>
        </a>
        <a href="#ziyaret" className={styles.quickItem}>
          <ClockIcon className={styles.quickIcon} />
          <span>
            <b><OpenStatus tone="dark" /></b>
            <small>Tüm çalışma saatleri</small>
          </span>
        </a>
        <a href={business.phoneHref} className={styles.quickItem}>
          <PhoneIcon className={styles.quickIcon} />
          <span>
            <b>{business.phoneDisplay}</b>
            <small>Paket sipariş ve rezervasyon</small>
          </span>
        </a>
      </div>
    </section>
  );
}

/* ---------- Öne çıkanlar: üç imza tabak ---------- */
export function Signature() {
  const dishes = signature.map((slug) => menu.find((d) => d.slug === slug)!).filter(Boolean);
  return (
    <section className="section" aria-labelledby="sig-title">
      <div className="wrap">
        <header className="head head--split">
          <p className="kicker" data-reveal>Öne çıkanlar</p>
          <h2 id="sig-title" className="h2" data-reveal>En çok sevilenler</h2>
          <a href="#menu" className={styles.textLink} data-reveal>Tüm menü <ArrowIcon /></a>
        </header>
        <ul className={styles.sigGrid}>
          {dishes.map((d) => {
            const img = findImage(d.slug);
            return (
              <li key={d.slug} className={styles.sigCard} data-reveal>
                <div className={styles.sigImg}>
                  {img && <Image src={img} alt={d.name} fill sizes="(max-width: 800px) 100vw, 33vw" />}
                  {d.tag && <span className={styles.sigTag}>{d.tag}</span>}
                </div>
                <div className={styles.sigBody}>
                  <div className={styles.sigRow}>
                    <h3 className="h3">{d.name}</h3>
                    <span className={styles.price}>{tl(d.price)}</span>
                  </div>
                  <p>{d.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Menü: kategorili, yapışkan sekmeli ---------- */
export function Menu() {
  const items = menu.map((d) => ({ ...d, image: findImage(d.slug) }));
  const cats = categories.filter((c) => items.some((d) => d.category === c.id)).map(({ id, name }) => ({ id, name }));
  return (
    <section className={`section ${styles.menu}`} id="menu" aria-labelledby="menu-title">
      <div className="wrap">
        <header className="head head--split">
          <p className="kicker" data-reveal>Menü</p>
          <h2 id="menu-title" className="h2" data-reveal>Menümüz</h2>
          <p className="lead" data-reveal>Fiyatlara KDV dahildir. Alerjiniz varsa lütfen sipariş verirken belirtin.</p>
        </header>
        <MenuList categories={cats} items={items} />
      </div>
    </section>
  );
}

/* ---------- Hikâye: çerçeveli video + kısa metin ---------- */
export function Story() {
  const video = findVideo("ocak");
  return (
    <section className={`section ${styles.story}`} id="hikaye" aria-labelledby="story-title">
      <div className={`wrap ${styles.storyGrid}`}>
        <div className={styles.storyMedia} data-reveal>
          {video
            ? <StoryVideo src={video} poster="/video/ocak-poster.jpg" className={styles.storyVideo} />
            : findImage("ocak") && <Image src={findImage("ocak")!} alt="" fill sizes="50vw" />}
        </div>
        <div className={styles.storyBody}>
          <p className="kicker" data-reveal>Hikâyemiz</p>
          <h2 id="story-title" className="h2" data-reveal>{story.title}</h2>
          {story.text.map((t, i) => <p key={i} className={styles.storyText} data-reveal>{t}</p>)}
          <dl className={styles.facts} data-reveal>
            {story.facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Rezervasyon ---------- */
export function Booking() {
  return (
    <section className={`section ${styles.booking}`} id="rezervasyon" aria-labelledby="booking-title">
      <div className={`wrap ${styles.bookingGrid}`}>
        <div className={styles.bookingIntro}>
          <p className="kicker" data-reveal>Rezervasyon</p>
          <h2 id="booking-title" className="h2" data-reveal>Masanızı ayırtın</h2>
          <p className="lead" data-reveal>Tarih, saat ve kişi sayısını seçin; talebiniz bize iletilsin. Onay mesajımızla masanız hazır.</p>
          <ul className={styles.bookingNotes} data-reveal>
            <li><b>Onay</b><span>Talebiniz WhatsApp&apos;tan gelir, kısa sürede yanıtlarız.</span></li>
            <li><b>Bekleme</b><span>Masanız rezervasyon saatinden itibaren 15 dakika tutulur.</span></li>
            <li><b>Gruplar</b><span>12 kişiden kalabalık gruplar ve özel günler için bizi arayın.</span></li>
          </ul>
          <a href={business.phoneHref} className={styles.textLink} data-reveal><PhoneIcon /> {business.phoneDisplay}</a>
        </div>
        <div className={styles.bookingCard} data-reveal>
          <Reservation />
        </div>
      </div>
    </section>
  );
}

/* ---------- Ziyaret: harita + saatler + eylemler ---------- */
export function Visit() {
  return (
    <section className="section" id="ziyaret" aria-labelledby="visit-title">
      <div className={`wrap ${styles.visitGrid}`}>
        <div className={styles.visitBody}>
          <p className="kicker" data-reveal>Ziyaret</p>
          <h2 id="visit-title" className="h2" data-reveal>Bizi bulun</h2>

          <div className={styles.block} data-reveal>
            <p className={styles.label}>Adres</p>
            <p className={styles.address}>{business.address[0]}<br />{business.address[1]}</p>
          </div>

          <div className={styles.block} data-reveal>
            <div className={styles.labelRow}>
              <p className={styles.label}>Çalışma saatleri</p>
              <OpenStatus />
            </div>
            <dl className={styles.hours}>
              {business.hours.map((h) => (
                <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>
              ))}
            </dl>
          </div>

          <div className={styles.actions} data-reveal>
            <a href={business.phoneHref} className="btn"><PhoneIcon /> Ara</a>
            <a href={mapsHref} className="btn btn--line" target="_blank" rel="noopener noreferrer"><PinIcon /> Yol tarifi al</a>
          </div>
        </div>

        <div className={styles.map} data-reveal>
          <iframe src={mapsEmbed} title={`${business.name} harita`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Alt bilgi ---------- */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Image src="/images/logo-gold.png" alt={business.name} width={1200} height={752} sizes="160px" />
          <p>{business.tagline} · {business.since}&apos;den beri</p>
          <a href="/hakkimizda" className={styles.footLink}>Hakkımızda</a>
        </div>
        <div>
          <p className={styles.footLabel}>Ziyaret</p>
          <p>{business.address[0]}<br />{business.address[1]}</p>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={styles.footLink}>Yol tarifi al</a>
        </div>
        <div>
          <p className={styles.footLabel}>Saatler</p>
          {business.hours.map((h) => <p key={h.days}>{h.days}: {h.time}</p>)}
        </div>
        <div>
          <p className={styles.footLabel}>İletişim</p>
          <a href={business.phoneHref} className={styles.footLink}>{business.phoneDisplay}</a>
          <a href={business.instagram} className={styles.footLink}>Instagram</a>
        </div>
      </div>
      <div className={`wrap ${styles.footerBottom}`}>
        <span>© {new Date().getFullYear()} {business.name}</span>
        <a href="#top">Başa dön ↑</a>
      </div>
    </footer>
  );
}

/* ---------- Mobil: altta sabit eylem şeridi ---------- */
export function MobileBar({ base = "" }: { base?: string }) {
  return (
    <nav className={styles.mobileBar} aria-label="Hızlı eylemler">
      <a href={business.phoneHref}><PhoneIcon /> Ara</a>
      <a href={`${base}#rezervasyon`}><CalendarIcon /> Rezervasyon</a>
      <a href={mapsHref} target="_blank" rel="noopener noreferrer"><PinIcon /> Yol tarifi</a>
      <a href={`${base}#menu`}><MenuIcon /> Menü</a>
    </nav>
  );
}
