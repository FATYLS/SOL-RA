import { BagDrawer, BagProvider } from "@/components/Bag";
import { BestSellers, Campaign, Collections, Footer, Hero, Nav, SoleraGirl, Story } from "@/components/Sections";
import { ThemeScroller } from "@/components/ThemeScroller";

export default function Home() {
  return (
    <BagProvider>
      <ThemeScroller />
      <Nav />
      <main>
        <Hero />
        <Story />
        <Collections />
        <Campaign />
        <BestSellers />
        <SoleraGirl />
      </main>
      <Footer />
      <BagDrawer />
    </BagProvider>
  );
}
