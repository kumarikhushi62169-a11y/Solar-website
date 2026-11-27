import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Benefits from "@/components/Benefits";
import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <>
      <Hero />

      <About />
      <Services />
      <Benefits />
      <Gallery />
      <Contact />
    </>
  );
}
