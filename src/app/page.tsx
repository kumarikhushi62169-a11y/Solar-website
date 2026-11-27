import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Benefits from "@/components/Benefits";
import Gallery from "@/components/Gallery";
import Stats from "@/components/Stats";
import Technology from "@/components/Technology";
import CallToAction from "@/components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Gallery />
      <Technology />
      <Benefits />
      <CallToAction />
      <Contact />
    </>
  );
}
