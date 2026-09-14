import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import RoleSection from "@/components/roles/RoleSection";
import SkillsSection from "@/components/skills/SkillsSection"; 
import AboutSection from '@/components/about/AboutSection';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto h-px max-w-6xl"
          style={{
            background: `linear-gradient(90deg, transparent, rgba(192,38,211,0.3), transparent)`
          }}/>
        <RoleSection />
        <SkillsSection />
        <AboutSection />
        <section id="contact" className="min-h-[30vh]"/>
      </main>
    </>
  );
}
