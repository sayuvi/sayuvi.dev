import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { HeroSection } from "@/components/sections/hero-section";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroSection />
      </main>
      <Footer />
    </>
  );
}
