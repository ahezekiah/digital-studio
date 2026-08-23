import Hero from "@/components/hero/Hero";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Temporary Spacer. Phase 3 will replace this with RoleSection. */}
        <section id="roles" className="relative flex min-h-[60vh] items-center justify-center border-t border-white/5 px-6">
          <div className="text-center">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-fuchsia-400">Phase 3</p>
            <h2 className="font-(family-name:--font-display) text-4xl font-black text-white sm:text-5xl">Featured Roles</h2>
            <p className="mx-auto mt-4 max-w-lg text-white/40">Full-Stack, Frontend, UI/UX, and Graphic Design cards will live here.</p>
          </div>
        </section>
        <section id="skills" className="min-h-[30vh]"/>
        <section id="about" className="min-h-[30vh]"/>
        <section id="contact" className="min-h-[30vh]"/>
      </main>
    </>
  );
}
