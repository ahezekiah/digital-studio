'use client';

import Link from "next/link";
import { useState } from "react";
import type { Role } from "@/types/portfolio";

interface RoleDetailProps {
    role: Role;
}

export default function RoleDetail({ role }: RoleDetailProps) {
    const [showProjects, setShowProjects ] = useState(false);

    return (
        <div className="min-h-screen bg-[#06050f]"
            style={{
                animation: 'fade-in 0.4s ease both'
            }}>
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 border-b backdrop-blur-xl"
                style={{
                    borderColor: 'rgba(192,38,211,0.15)',
                    background: 'rgba(6,5,15,0.85)'
                }}>
                <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-4">
                    <Link href='/#roles'
                        className="flex items-center gap-2 text-sm font-medium text-[#8b7da8] transition-all duration-200 hover:gap-3"
                        onMouseEnter={(event) => { event.currentTarget.style.color = role.color }}
                        onMouseLeave={(event) => { event.currentTarget.style.color = '#8b7da8' }}>
                        <span>←</span>
                        <span>Back</span>
                    </Link>
                    <div className="h-4 w-px bg-fuchsia-600/30"/>
                    <span className="font-mono text-xs tracking-[0.15em]"
                        style={{
                            color: role.color
                        }}>
                        {role.title}
                    </span>
                </div>
            </div>
            <div className="mx-auto max-w-6xl px-6 py-16">
                {/* Top Area */}
                <div className="mb-20 grid grid-cols-1 gap-16 lg:grid-cols-2">
                    {/* Left */}
                    <div style={{ animation: 'slide-in-left 0.7s cubic-bezier(0.16,1,0.3,1) both'}}>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs tracking-[0.12em]"
                            style={{
                                background: `${role.color}15`,
                                border: `1px solid ${role.color}40`,
                                color: role.color
                            }}>
                            ◆ {role.title}
                        </div>
                        <h1 className="mb-6 bg-clip-text font-(family-name:--font-display) text-[clamp(2.5rem,5vw,4rem)] font-black leading-tight text-transparent"
                            style={{ backgroundImage: `linear-gradient(135deg, #f0eeff, ${role.color})`}}>
                            {role.shortDescription}
                        </h1>
                        <p className="mb-8 text-base leading-relaxed text-[#8b7da8]">{role.description}</p>
                        <div className="mb-8 flex flex-wrap gap-2">
                            {role.skills.map((skill) => (
                                <span key={skill} className="rounded-full border px-3 py-1.5 font-mono text-xs"
                                    style={{
                                        borderColor: `${role.color}80`,
                                        color: role.color,
                                        background: `${role.color}0d`
                                    }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                        <button type="button" onClick={() => setShowProjects(true)}
                            className="flex items-center gap-3 rounded-full px-8 py-4 font-(family-name:--font-display) text-sm font-bold text-white transition-all duration-300"
                            style={{
                                background: `linear-gradient(135deg, ${role.color}, ${role.color}aa)`,
                                boxShadow: `0 0 30px ${role.glowColor}`
                            }}
                            onMouseEnter={(event) => {
                                event.currentTarget.style.transform = 'translateY(-2px)';
                                event.currentTarget.style.boxShadow = `0 0 50px ${role.glowColor}`;
                            }}
                            onMouseDown={(event) => {
                                event.currentTarget.style.transform = 'translateY(0)';
                                event.currentTarget.style.boxShadow = `0 0 30px ${role.glowColor}`;
                            }}>
                            <span>View Projects</span>
                            <span style={{ animation: showProjects ? 'none' : 'role-float 1.5s ease-in-out infinite' }}>({role.projectCount})</span>
                            <span>↓</span>
                        </button>
                    </div>
                    {/* Responsibilities */}
                    <div style={{ animation: 'slide-in-right 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both' }}>
                        <h2 className="mb-6 fon-mono text-sm font-bold tracking-[0.15em" style={{ color: role.color }}>RESPONSIBILITIES</h2>
                        <div className="space-y-3">
                            {role.responsibilities.map((responsibility, index) => (
                                <div key={responsibility}
                                    className="flex items-start gap-3 rounded-xl border bg-[#0e0c1e] p-4 transition-colors duration-200"
                                    style={{
                                        borderColor: 'rgba(129,38,21,,0.12)',
                                        animation: `slide-in-right 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + index * 0.06}s both`
                                    }}
                                    onMouseEnter={(event) => { event.currentTarget.style.borderColor = `${role.color}40`; }}
                                    onMouseLeave={(event) => { event.currentTarget.style.borderColor = 'rgba(192,38,211,0.12)'; }}>
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                        style={{
                                            background: role.color,
                                            boxShadow: `0 0 8px ${role.color}`
                                        }}/>
                                    <span className="text-sm leading-relaxed text-[#c4b5fd]">{responsibility}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Projects Reveal */}
                {showProjects && (
                    <div style={{ animation: 'slide-up 0.6s cubic-bezier(0.16,1,0.3,1) both'}}>
                        <div className="mb-12 flex items-center gap-4">
                            <div className="h-px flex-1" 
                                style={{
                                    background: `linear-gradient(to right, ${role.color}40, transparent)`
                                }}/>
                            <h2 className="font-(family-name:--font-display) text-2xl font-black"
                                style={{
                                    color: role.color,
                                }}>
                                Projects
                            </h2>
                            <div className="h-px flex-1" 
                                style={{
                                    background: `linear-gradient(to left, ${role.color}40, transparent)`
                                }}/>
                        </div>
                        <div className="rounded-2xl border border-fuchsia-600/15 bg-[#0e0c1e] px-6 py-16 text-center">
                            <p className="font-mono text-xs tracking-[0.15em]"
                                style={{
                                    color: role.color
                                }}>
                                PHASE 4
                            </p>
                            <h3 className="mt-3 font-(family-name:--font-display) text-2xl font-bold text-white">
                                Project Timeline coming next.
                            </h3>
                            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#8b7da8]">
                                Your real projects will be filtered by this role and displayed here as an animated resume-style timeline.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}