'use client';

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import type { Role } from "@/types/portfolio";
import RoleAnimation from "./RoleAnimation";

interface RoleCardProps {
    role: Role;
    index: number;
}

export default function RoleCard({ role, index }: RoleCardProps) {
    const [hovered, setHovered] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });

    function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
        if (!cardRef.current) {
            return;
        }
        const rect = cardRef.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: y * 12, y: -x * 12 });
    }

    function handleMouseLeave() {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
    }
    return (
        <div ref={cardRef} onMouseEnter={() => setHovered(true)} 
            onMouseLeave={handleMouseLeave} onMouseMove={handleMouseMove}
            className="relative h-full"
            style={{
                animation: `scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + index * 0.1}s both`,
                transform: `perpsective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovered ? 'translateY(-8px)' : 'trasnlateY(0)'}`,
                transition: 'transform 0.2s ease, box-shadow 0.3s ease'
            }}>
            <Link href={`/roles/${role.slug}`} className="block h-full">
                {/* Animated Outer Border */}
                <div className="absoluter inset-0 rounded-2xl"
                    style={{
                        background: `linear-gradient(135deg, ${role.color}, transparent, ${role.color})`,
                        backgroundSize: '300% 300%',
                        animation: hovered ? 'shimmer 2s linear inifinte' : 'none',
                        opacity: hovered ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                        padding: '1px'
                    }}>
                    <div className="absolute inset-px rounded-2xl bg-[#0e0c1e]" />
                </div>
                {/* Card */}
                <div className="relative h-full overflow-hidden rounded-2xl"
                    style={{
                        background: '#0e0c1e',
                        border: `1px solid ${hovered ? `${role.color}60` : 'rgba(192, 38, 211, 0.15)'}`,
                        transition: 'border-color 0.3s ease',
                        boxShadow: hovered ? `0 20px 60px ${role.glowColor}, 0 0 0 1px ${role.color}30` : `0 4px 20px rgba(0,0,0,0.4)`
                    }}>
                    {/* Glow */}
                    <div className="pointer-events-none absolute inset-0" 
                        style={{
                            background: `radial-gradient(ellipse at 50% 0%, ${role.color} 15 0%, trasnparent 70%)`,
                            opacity: hovered ? 1 : 0,
                            transition: 'opacity 0.3s ease'
                        }}/>
                    <div className="relative flex h-full flex-col p-8">
                        {/* Animation */}
                        <div className="mb-6 flex h-32 items-center justify-center">
                            <RoleAnimation type={role.animation} active={hovered} color={role.color}/>
                        </div>
                        {/* Title */}
                        <h3 className="mb-2 font-(family-name:--font-display) text-[1.4rem] font-black"
                            style={{
                                color: hovered ? role.color : '#f0eef',
                                transition: 'color 0.3s ease',
                                textShadow: hovered ? `0 0 20px ${role.color}80` : 'none'
                            }}>
                            {role.title}
                        </h3>
                        {/* Subtitle */}
                        <p className="mb-6 min-h-12 text-sm leading-relaxed text-[#8b7da8]">{role.shortDescription}</p>
                        {/* Stats */}
                        <div className="mb-6 flex gap-6">
                            <div>
                                <div className="mb-0.5 font-mono text-xs text-[#8b7da8]">Projects</div>
                                <div className="font-(family-name:--font-display) text-lg font-bold" 
                                    style={{ color: role.color }}>
                                    {role.projectCount}
                                </div>
                            </div>
                            <div>
                                <div className="mb-0.5 font-mono text-xs text-[#8b7da8]">Skills</div>
                                <div className="font-(family-name:--font-display) text-lg font-bold" 
                                    style={{ color: role.color }}>
                                    {role.skillCount}
                                </div>
                            </div>
                        </div>
                        {/* CTA (Call To Action) */}
                        <div className="mt-auto flex items-center gap-2 font-mono text-sm font-semibold"
                            style={{
                                color: role.color,
                                opacity: hovered ? 1 : 0.6,
                                transition: 'opacity 0.3s ease'
                            }}>
                            <span>Explore This Role</span>
                            <span style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.3s ease' }}>→</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
}