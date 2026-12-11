import { MotionRoot } from "@/components/effects/motion-root";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ReportsSection } from "@/components/sections/reports-section";
import { StackSection } from "@/components/sections/stack-section";
import { StatementSection } from "@/components/sections/statement-section";

export default function Home() {
  return (
    <>
      <MotionRoot />
      <Nav />
      <main>
        <HeroSection />
        <AboutSection />
        <StatementSection />
        <ProjectsSection />
        <ReportsSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
