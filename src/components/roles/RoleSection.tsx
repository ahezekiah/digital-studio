import { roles } from "@/data/roles";
import RoleCard from "./RoleCard";
import Reveal from "../animation/Reveal";
import Stagger from "../animation/Stagger";
import StaggerItem from "../animation/StaggerItem";

export default function RoleSection() {
    return (
        <section id="roles" className="relative px-6 py-24">
            {/* Background */}
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(ellipse 65% 50% at 50% 50%, rgba(192, 38, 211, 0.045) 0%, transparent 70%)`
                }} />
            <div className="relative mx-auto max-w-375">
                {/* Heading */}
                <Reveal>
                    <div className="mb-16 text-center"
                        style={{ animation: 'slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both' }}>
                        <p className="mb-3 font-mono text-sm tracking-[0.2em] text-fuchsia-600">{'// What I Do'}</p>
                        <h2 className="gradient-text mb-4 font-(family-name:--font-display) text-[clamp(2.2rem,5vw,3.5rem)] font-black">Featured Roles</h2>
                        <p className="mx-auto max-w-140 leading-7 text-[#8b7da8]">
                            Hover to see my signature. Click to explore responsibilities,
                            projects, timelines, and the tools I use in each role.
                        </p>
                    </div>
                </Reveal>
                {/* Cards */}
                <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" stagger={0.1}>
                    {roles.map((role, index) => (
                        <StaggerItem key={role.slug}>
                            <RoleCard role={role} index={index} />
                        </StaggerItem>
                        
                    ))}
                </Stagger>
            </div>
        </section>
    );
}