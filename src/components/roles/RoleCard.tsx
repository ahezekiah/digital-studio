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
        setTilt({ x: y * 7, y: -x * 7 });
    }

    function handleMouseLeave() {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
    }
    return (
        <div className="h-full"
            style={{
                animation: `scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + index * 0.1}s both`,
            }}>
            <div ref={cardRef} onMouseEnter={() => setHovered(true)}
                onMouseLeave={handleMouseLeave} onMouseMove={handleMouseMove}
                className="relative h-full"
                style={{
                    transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) 'translateY(${hovered ? '-6px' : '0'})`,
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.2s ease, box-shadow 0.3s ease',
                    willChange: 'transform'
                }}>
                <Link href={`/roles/${role.slug}`} className="block h-full"
                    style={{
                        transformStyle: 'preserve-3d'
                    }}>
                    {/* Animated Outer Border */}
                    <div className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{
                            background: `linear-gradient(135deg, ${role.color}, transparent, ${role.color})`,
                            backgroundSize: '300% 300%',
                            animation: hovered ? 'shimmer 2s linear infinite' : 'none',
                            opacity: hovered ? 1 : 0,
                            transition: 'opacity 0.3s ease',
                            padding: '1px'
                        }}>
                        <div className="absolute inset-px rounded-2xl bg-[#0e0c1e]" />
                    </div>
                    {/* Card */}
                    <div className="relative h-full rounded-2xl"
                        style={{
                            background: '#0e0c1e',
                            border: `1px solid ${hovered ? `${role.color}60` : 'rgba(192, 38, 211, 0.15)'}`,
                            boxShadow: hovered ? `0 20px 60px ${role.glowColor}, 0 0 0 1px ${role.color}30` : `0 4px 20px rgba(0,0,0,0.4)`,
                            transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                            transformStyle: 'preserve-3d'
                        }}>
                        {/* Glow */}
                        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                            <div className="absolute inset-0"
                                style={{
                                    background: `radial-gradient(ellipse at 50% 0%, ${role.color} 15 0%, transparent 70%)`,
                                    opacity: hovered ? 1 : 0,
                                    transition: 'opacity 0.3s ease'
                                }} />
                        </div>

                        <div className="relative flex h-full flex-col p-8"
                            style={{
                                transformStyle: 'preserve-3d'
                            }}>
                            {/* Animation */}
                            <div className="mb-6 flex h-32 items-center justify-center"
                                style={{
                                    transform: 'translateZ(25px)'
                                }}>
                                <RoleAnimation type={role.animation} active={hovered} color={role.color} />
                            </div>
                            <div className="flex- flex-1 flex-col"
                                style={{
                                    transform: 'translateZ(12px)'
                                }}>
                                {/* Title */}
                                <h3 className="mb-2 font-(family-name:--font-display) text-[1.4rem] font-black"
                                    style={{
                                        color: hovered ? role.color : '#f0eeff',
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
                    </div>
                </Link>
            </div>
        </div>

    );
}