import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import EducationSkills from "@/components/EducationSkills";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans selection:bg-[#ff1e27] selection:text-white">
      <Navbar />
      <Hero />
      <Projects />
      <EducationSkills />
      <ContactSection />
    </main>
  );
}
