import BackgroundGrid from "@/components/BackgroundGrid";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import UniWay from "@/components/UniWay";
import CurrentProject from "@/components/CurrentProject";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Philosophy from "@/components/Philosophy";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      {/* Background visual components */}
      <BackgroundGrid />
      <Navbar />

      {/* Main scrolling layout content */}
      <main className="relative z-10 w-full flex flex-col items-center">
        <div className="w-full max-w-7xl mx-auto">
          <Hero />
          <About />
          <Experience />
          <UniWay />
          <CurrentProject />
          <Skills />
          <Projects />
          <Timeline />
          <Philosophy />
          <Contact />
        </div>
      </main>
    </>
  );
}
