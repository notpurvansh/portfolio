import Hero from "@/components/Hero";
import Telemetry from "@/components/Telemetry";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Cinematic from "@/components/Cinematic";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Telemetry />
      <About />
      <Projects />
      <Skills />
      <Cinematic />
      <Achievements />
      <Contact />
    </>
  );
}
