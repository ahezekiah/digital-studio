'use client';

import Link from "next/link";
import type { Project, Skill } from "@/types/portfolio";
import { motion, AnimatePresence } from "motion/react";

interface SkillProjectPanelProps {
    skill: Skill | null;
    projects: Project[];
    color: string;
}

function EmptyState({ color }: { color: string; }) {
    return (
        <div className="flex min-h-90 flex-col items-center justify-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border font-mono text-3xl"
                style={{
                    color,
                    borderColor: `${color}40`,
                    background: `${color}10`,
                    boxShadow: `0 0 40px ${color}15`
                }}>
                {'</>'}
            </div>
            <h3 className="text-xl font-bold text-[#f0eeff]">Select A Skill</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#8b7da8]">
                Choose a skill to see how it connects to the projects in my portfolio.
            </p>
        </div>
    );
}

export default function SkillProjectPanel({ skill, projects, color }: SkillProjectPanelProps) {
    return (
        <aside className="relative min-h-105 overflow-hidden rounded-3xl border p-7 lg:sticky lg:top-28 lg:self-start"
            style={{
                background: '#0e0c1e',
                borderColor: `${color}30`,
                boxShadow: `0 25px 80px ${color}10`
            }}>
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(circle at 100% 0%, ${color}18, transparent 45%)`
                }} />
            <AnimatePresence mode="wait">
                <motion.div className="relative" key={skill?.name ?? 'empty'}
                    initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.25 }}>
                    {!skill ? (
                        <EmptyState color={color} />
                    ) : (
                        <>
                            <p className="mb-3 font-mono text-xs"
                                style={{
                                    color,
                                    letterSpacing: '0.15em'
                                }}>
                                SELECTED SKILL
                            </p>
                            <h3 className="text-3xl font-black text-[#f0eeff]">{skill.name}</h3>
                            <p className="mt-4 leading-relaxed text-[#8b7da8]">{skill.description}</p>
                            <div className="my-7 bg-white/6" />
                            <div className="mb-4 flex items-center justify-between">
                                <p className="text-sm font-semibold text-[#f0eeff]">Related Projects</p>
                                <span className="font-mono text-sm"
                                    style={{
                                        color
                                    }}>
                                    {projects.length}
                                </span>
                            </div>
                            {projects.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-white/8 p-5">
                                    <p className="text-sm leading-relaxed text-[#8b7da8]">
                                        This skill is part of my skillset, but no featured projects are currently associated with them.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {projects.map((project) => (
                                        <Link key={project.slug} href={`/projects/${project.slug}`}
                                            className="group block rounded-2xl border border-white/6 bg-white/25 p-4 transition-all duration-300 hover:translate-x-1">
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <p className="font-bold text-[#f0eeff]">{project.title}</p>
                                                    <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-[#8b7da8]">{project.subtitle}</p>
                                                </div>
                                                <span className="transition-transform duration-300 group-hover:rotate-45"
                                                    style={{
                                                        color
                                                    }}>
                                                    ↗
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-1.5">
                                                {project.technologies.slice(0, 4).map((technology) => (
                                                    <span key={technology} className="rounded-full border border-white/6 px-2 py-1 text-[10px] text-[#8b7da8]">
                                                        {technology}
                                                    </span>
                                                ))}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </motion.div>
            </AnimatePresence>

        </aside>
    );
}