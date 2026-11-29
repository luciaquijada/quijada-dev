import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillsMatrix from "@/components/SkillsMatrix";
import Highlights from "@/components/Highlights";
import Projects from "@/components/Projects";
import EducationLanguages from "@/components/EducationLanguages";
import Footer from "@/components/Footer";

// Imports estáticos: en un portfolio corto el dynamic() generaba más chunks
// y más trabajo de hidratación en cascada al hacer scroll.
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative">
        <Hero />
        <About />
        <SkillsMatrix />
        <Highlights />
        <Projects />
        <EducationLanguages />
      </main>
      <Footer />
    </>
  );
}
