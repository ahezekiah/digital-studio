import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import RoleSection from "@/components/roles/RoleSection";
import SkillsSection from "@/components/skills/SkillsSection"; 
import AboutSection from '@/components/about/AboutSection';
import ContactSection from '@/components/contact/ContactSection';
import Footer from '@/components/layout/Footer';
import SectionDivider from "@/components/animation/SectionDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionDivider/>
        <RoleSection />
        <SectionDivider/>
        <SkillsSection />
        <SectionDivider/>
        <AboutSection />
        <SectionDivider/>
        <ContactSection />
      </main>
      <Footer/>
    </>
  );
}
