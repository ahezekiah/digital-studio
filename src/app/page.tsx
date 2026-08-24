import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";
import RoleSection from "@/components/roles/RoleSection";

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
        {/* Temporary Spacer. Phase 5 will replace this. */}
        <section id="skills" className="flex min-h-[40vh] items-center justify-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/20">Skills - Phase 5</p>
        </section>
        <section id="about" className="min-h-[30vh]"/>
        <section id="contact" className="min-h-[30vh]"/>
      </main>
    </>
  );
}
