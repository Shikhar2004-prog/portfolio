import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Interests } from "@/components/Interests";
import { Publications } from "@/components/Publications";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Recognition } from "@/components/Recognition";
import { Journey } from "@/components/Journey";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Interests />
        <Publications />
        <Projects />
        <Experience />
        <Skills />
        <Recognition />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
