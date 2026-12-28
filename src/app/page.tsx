import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import { QuickInfo, Signature, Menu, Story, Booking, Visit, Footer, MobileBar } from "@/components/Sections";
import { findVideo } from "@/lib/assets";

// Sayfa akışı: video → hızlı bilgi → öne çıkanlar → menü → hikâye → rezervasyon → ziyaret
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero videoSrc={findVideo("story")} mobileVideoSrc={findVideo("story-mobile")} />
        <QuickInfo />
        <Signature />
        <Menu />
        <Story />
        <Booking />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
