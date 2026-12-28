import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Başlıklar, mekân adı ve menü ürün adları: Fraunces (SemiBold/Bold, ürünlerde Medium)
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"], // latin-ext: İ ı Ş ş Ğ ğ Ö Ç
  axes: ["opsz", "SOFT"],
});

// Fiyat, porsiyon ve içerik metinleri: Source Sans 3
const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: { default: "Közden — Ocakbaşı & Dürüm", template: "%s · Közden" },
  description: "Meşe kömüründe dönen döner, elde açılan lavaş.",
  openGraph: {
    title: "Közden — Ocakbaşı & Dürüm",
    description: "Meşe kömüründe dönen döner, elde açılan lavaş.",
    locale: "tr_TR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C1917",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // lang="tr": text-transform: uppercase "i" harfini "İ" yapar (I değil)
    <html lang="tr" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
