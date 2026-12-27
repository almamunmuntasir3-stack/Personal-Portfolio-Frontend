import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { TerminalSection } from "@/components/sections/TerminalSection";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { WhyMe } from "@/components/sections/WhyMe";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <TerminalSection />
      <Services />
      <Projects />
      <Process />
      <WhyMe />
      <ResumeSection />
      <Testimonials />
      <Contact />
    </>
  );
}
