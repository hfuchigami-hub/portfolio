import { Cases } from "@/components/sections/Cases";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { Gallery } from "@/components/sections/Gallery";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Profile } from "@/components/sections/Profile";
import { Services } from "@/components/sections/Services";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="section-light">
          <Services />
          <Stats />
          <Cases />
          <Gallery />
          <Testimonials />
          <Process />
          <FaqSection />
          <Profile />
        </div>
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
