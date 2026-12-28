// İşletme bilgileri ve içerik: metin değişiklikleri yalnızca bu dosyadan yapılır.

export const business = {
  name: "Közden",
  tagline: "Ocakbaşı & Dürüm",
  since: 1987,
  address: ["Örnek Mah. Köz Sok. No: 7", "Kadıköy, İstanbul"],
  mapsQuery: "Örnek Mah. Köz Sok. No: 7 Kadıköy İstanbul",
  district: "Kadıköy",
  hours: [
    { days: "Pazartesi – Perşembe", time: "11:00 – 23:00" },
    { days: "Cuma – Cumartesi", time: "11:00 – 01:00" },
    { days: "Pazar", time: "12:00 – 22:00" },
  ],
  // "Şu an açık mı" için: gün 0 = Pazar. Gece yarısını geçen kapanış (01:00) desteklenir.
  schedule: [
    { day: 0, open: "12:00", close: "22:00" },
    { day: 1, open: "11:00", close: "23:00" },
    { day: 2, open: "11:00", close: "23:00" },
    { day: 3, open: "11:00", close: "23:00" },
    { day: 4, open: "11:00", close: "23:00" },
    { day: 5, open: "11:00", close: "01:00" },
    { day: 6, open: "11:00", close: "01:00" },
  ],
  phoneDisplay: "0 (000) 000 00 00",
  phoneHref: "tel:+900000000000",
  // Rezervasyon talepleri bu WhatsApp hattına gelir (ülke kodu ile, başında + olmadan)
  whatsapp: "900000000000",
  instagram: "#",
};

// Video üstündeki kaydırmalı yazılar. from/to: hero kaydırma oranı (0..1), videodaki ana göre.
// Aralıklar bitişik: bir satır çıkarken sıradaki girer, ekran hiç yazısız kalmaz.
export const heroLines: { from: number; to: number; title: string; sub: string; smoke?: boolean }[] = [
  { from: 0.0, to: 0.22, title: "Közde pişer.", sub: "Dönerimiz meşe kömürü ocağında, gaz kullanılmadan yavaş yavaş pişer.", smoke: true },
  { from: 0.22, to: 0.45, title: "Siparişe kesilir.", sub: "Dış yüzü kızaran et, servisten hemen önce ince ince kesilir." },
  { from: 0.45, to: 0.72, title: "Günlük lavaş.", sub: "Lavaşlarımız her sabah açılır; sebzeler gün içinde taze doğranır." },
  { from: 0.72, to: 1.01, title: "Sıcak servis.", sub: "Dürümünüz sarılır ve bekletilmeden servis edilir." },
];


export const categories = [
  { id: "doner", name: "Döner & Dürüm" },
  { id: "izgara", name: "Izgara" },
  { id: "firin", name: "Fırın" },
  { id: "meze", name: "Çorba & Meze" },
  { id: "tatli", name: "Tatlı" },
  { id: "icecek", name: "İçecek" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Dish = {
  slug: string; // public/images/<slug>.png
  category: CategoryId;
  name: string;
  price: number;
  desc: string;
  tag?: string;
};

export const menu: Dish[] = [
  { slug: "durum", category: "doner", name: "Et Döner Dürüm", price: 320, desc: "Lavaş, 140 g döner, domates, sumaklı soğan, maydanoz", tag: "En çok giden" },
  { slug: "iskender", category: "doner", name: "İskender", price: 410, desc: "Tırnak pide, közlenmiş domates sosu, kızgın tereyağı, yoğurt" },
  { slug: "tavuk", category: "doner", name: "Tavuk Dürüm", price: 260, desc: "Yoğurtlu marine but, patates, turşu, sarımsaklı sos" },
  { slug: "pilav-doner", category: "doner", name: "Pilav Üstü Döner", price: 360, desc: "Tereyağlı pirinç pilavı, 140 g döner, közde biber ve domates" },
  { slug: "ekmek-doner", category: "doner", name: "Ekmek Arası Döner", price: 280, desc: "Yarım ekmek, döner, domates, sumaklı soğan, maydanoz" },
  { slug: "porsiyon-doner", category: "doner", name: "Porsiyon Döner", price: 390, desc: "Küp pide üstünde 180 g döner, közde biber ve domates, sumaklı soğan" },
  { slug: "adana", category: "izgara", name: "Adana Kebap", price: 380, desc: "Zırhla çekilmiş kuzu, közde biber ve domates, sumaklı soğan" },
  { slug: "kuzu-sis", category: "izgara", name: "Kuzu Şiş", price: 450, desc: "Közde kuzu kuşbaşı, lavaş, közde biber ve domates, sumaklı soğan" },
  { slug: "tavuk-sis", category: "izgara", name: "Tavuk Şiş", price: 300, desc: "Yoğurtlu marine tavuk, lavaş, közde biber ve domates, sarımsaklı yoğurt" },
  { slug: "urfa", category: "izgara", name: "Urfa Kebap", price: 380, desc: "Zırhla çekilmiş kuzu, acısız; közde biber ve domates, sumaklı soğan" },
  { slug: "beyti", category: "izgara", name: "Beyti Sarma", price: 440, desc: "Lavaşa sarılı kebap, domates sosu, kızgın tereyağı, yoğurt" },
  { slug: "patlican", category: "izgara", name: "Patlıcan Kebap", price: 420, desc: "Közde patlıcan ve kıyma köfte aynı şişte, lavaş, sumaklı soğan" },
  { slug: "ciger", category: "izgara", name: "Ciğer Şiş", price: 360, desc: "Kuzu ciğeri, kuyruk yağı, sumaklı soğan, közde biber, limon" },
  { slug: "kanat", category: "izgara", name: "Tavuk Kanat", price: 290, desc: "Biber salçalı marine kanat, közde; limon, sumaklı soğan" },
  { slug: "lahmacun", category: "firin", name: "Lahmacun", price: 120, desc: "İnce hamur, baharatlı kıyma; maydanoz, sumaklı soğan, limon" },
  { slug: "pide", category: "firin", name: "Kıymalı Pide", price: 280, desc: "Tereyağlı hamur, kıyma, domates, sivri biber" },
  { slug: "mercimek", category: "meze", name: "Mercimek Çorbası", price: 120, desc: "Kırmızı mercimek, biberli tereyağı, nane, limon" },
  { slug: "ezme", category: "meze", name: "Acılı Ezme", price: 90, desc: "İnce kıyılmış domates, biber, soğan, nar ekşisi, zeytinyağı" },
  { slug: "meze", category: "meze", name: "Meze Tabağı", price: 260, desc: "Ezme, haydari, közde patlıcan salatası, cacık, sumaklı soğan" },
  { slug: "icli-kofte", category: "meze", name: "İçli Köfte", price: 180, desc: "Bulgur kabuk, baharatlı kıyma iç; 3 adet, limon" },
  { slug: "kunefe", category: "tatli", name: "Künefe", price: 220, desc: "Kadayıf, tuzsuz peynir, şerbet, Antep fıstığı" },
  { slug: "katmer", category: "tatli", name: "Katmer", price: 260, desc: "İncecik hamur, kaymak, Antep fıstığı" },
  { slug: "ayran", category: "icecek", name: "Bakır Tasta Ayran", price: 60, desc: "Köpüklü, buz gibi" },
  { slug: "salgam", category: "icecek", name: "Şalgam", price: 60, desc: "Acılı ya da acısız" },
];



// Öne çıkan üç yemek (büyük fotoğraflı kartlar)
export const signature = ["durum", "iskender", "adana"];

// "Ocak" bölümü: kısa hikâye ve üç bilgi
export const story = {
  title: "Aynı ocak, aynı tarif.",
  text: [
    "Közden, 1987'de tek bir ocak ve bir döner şişiyle açıldı. Bugün de et her sabah dükkânda hazırlanır, şişe elde dizilir ve meşe kömürünün karşısında pişer.",
    "Lavaş gün içinde açılır, sebzeler sipariş yoğunluğuna göre taze doğranır. Menümüz kısa; çünkü her tabağı aynı özenle çıkarabileceğimiz kadarını sunuyoruz.",
  ],
  facts: [
    { value: "1987", label: "Açılış" },
    { value: "Meşe kömürü", label: "Ocak" },
    { value: "Günlük", label: "Lavaş ve sebze" },
  ],
};

// Rezervasyon kuralları
export const reservation = {
  daysAhead: 14,        // kaç gün sonrasına kadar rezervasyon alınır
  slotMinutes: 30,      // saat aralığı
  lastSeating: 60,      // kapanıştan kaç dakika öncesine kadar masa verilir
  minNotice: 60,        // bugün için en az kaç dakika sonrası seçilebilir
  maxParty: 12,         // üstü için telefonla aranır
};

// Hakkımızda sayfası (/hakkimizda). Metinleri gerçek bilgilerle güncelleyin.
export const about = {
  title: "Bir ocak, bir tarif.",
  lead: "Közden, meşe kömürü ocağı ve elde dizilen dönerle bir mahalle ocakbaşısı olarak başladı. Bugün de aynı ocağın başındayız.",
  story: [
    "Her sabah etimizi dükkânda kendimiz hazırlıyor, şişe elde diziyoruz. Döner meşe kömürünün karşısında saatlerce, acele etmeden pişiyor; dış yüzü kızardıkça siparişe göre kesiliyor.",
    "Lavaşı gün içinde açıyor, sebzeleri yoğunluğa göre taze doğruyoruz. Menümüzü kısa tutmamızın sebebi basit: her tabağı aynı özenle çıkarabileceğimiz kadarını sunmak.",
  ],
  values: [
    { title: "Meşe kömürü", text: "Ocağımızda gaz yok. Eti meşe kömürünün ateşinde, yavaş yavaş pişiriyoruz." },
    { title: "Günlük hazırlık", text: "Et her sabah dizilir, lavaş gün içinde açılır, sebzeler taze doğranır." },
    { title: "Kısa menü", text: "Az çeşit, çok emek. Her tabağı aynı özenle hazırlayabileceğimiz kadar." },
  ],
  gallery: ["/images/steps/1.jpg", "/images/ocak.png", "/images/steps/3.jpg", "/images/durum.png", "/images/steps/2.jpg", "/images/steps/4.jpg"],
};
