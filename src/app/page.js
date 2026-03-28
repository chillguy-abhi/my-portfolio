import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Skills from "@/components/Skills";
import SectionWrapper from "@/components/SectionWrapper";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] text-white">
      <Navbar />
      <Hero />
      <SectionWrapper>
  <About />
</SectionWrapper>
      <SectionWrapper>
  <Projects />
</SectionWrapper>
      <SectionWrapper>
  <Skills />
</SectionWrapper>
      <SectionWrapper>
  <Contact />
</SectionWrapper>
    </main>
  );
}