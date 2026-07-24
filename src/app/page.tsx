import Preloader from "@/components/v2/Preloader";
import Cursor from "@/components/v2/Cursor";
import Background from "@/components/v2/Background";
import Nav from "@/components/v2/Nav";
import Hero from "@/components/v2/Hero";
import About from "@/components/v2/About";
import Marquee from "@/components/v2/Marquee";
import Work from "@/components/v2/Work";
import ExperienceSection from "@/components/v2/ExperienceSection";
import Services from "@/components/v2/Services";
import ContactSection from "@/components/v2/ContactSection";

export default function Home() {
  return (
    <main className="v2-body v2-grain relative min-h-screen overflow-x-clip">
      <Preloader />
      <Cursor />
      <Background />
      <Nav />
      <div className="relative z-10">
        <Hero />
        <About />
        <Marquee />
        <Work />
        <ExperienceSection />
        <Services />
        <ContactSection />
      </div>
    </main>
  );
}
