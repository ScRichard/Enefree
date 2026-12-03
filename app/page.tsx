import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/main/Hero";
import Services from "@/components/sections/Services";
import Business from "@/components/sections/Business";
import Process from "@/components/sections/Process";
import Electromobility from "@/components/sections/Electromobility";
import { About, Contact, Grants } from "@/components/sections/Information";
import Packages from "@/components/sections/Packages";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top">
        <Hero />
        <Packages />
        <Services />
        <Business />
        <Process />
        <Electromobility />
        <Grants />
        <About />
        <Contact />
      </main>

      <Footer />

    </>
  );
}
