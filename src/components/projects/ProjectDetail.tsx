'use client';

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/types/portfolio";
import ProjectGallery from "./ProjectGallery";

interface ProjectDetailProps {
    project: Project;
}

type ProjectTab = 'overview' | 'tasks' | 'impact';

function ProjectMilestones({ project }:{ project: Project; }) {
    if (!project.milestones?.length) {
        return null;
    }

    return (
        <div>
            <p className="mb-6 font-mono text-xs font-semibold tracking-widest"
                style={{
                    color: project.color
                }}>
                TIMELINE
            </p>
            <div className="relative pl-8">
                <div className="absolute left-2 top-2 w-0.5 rounded-full"
                    style={{
                        height: 'calc(100% - 16px)',
                        background: `linear-gradient(to bottom, ${project.color}, transparent)`
                    }}/>
                {project.milestones.map((milestone, index) => (
                    <div key={milestone.label} className="relative mb-7"
                        style={{
                            animation: `slide-in-right 0.5s ease ${index * 0.08}s both`
                        }}>
                        <div className="absolute -left-8 top-1.5 h-3 w-3 rounded-full border-2 bg-[#06050f]"
                            style={{
                                borderColor: project.color,
                                boxShadow: `0 0 8px ${project.color}60`
                            }}/>
                        <div className="mb-1 font-mono text-xs"
                            style={{
                                color: project.color
                            }}>
                            {milestone.time}    
                        </div>
                        <h3 className="mb-1 font-(family-name:--font-display) font-semibold text-[#f0eeff">
                            {milestone.label}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#8b7da8]">
                            {milestone.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
    const [activeTab, setActiveTab] = useState<ProjectTab>('overview');
    const tabs: {
        id: ProjectTab;
        label: string;
    }[] = [
        {
            id: 'overview',
            label: 'Overview'
        },
        {
            id: 'tasks',
            label: 'Tasks'
        },
        {
            id: 'impact',
            label: 'Impact'
        }
    ];

    return (
        <div className="min-h-screen bg-[#06050f]">
            {/* Sticky Nav */}
            <div className="sticky top-0 z-30 border-b backdrop-blur-xl"
                style={{
                    borderColor: 'rgba(192, 38, 211, 0.15)',
                    background: 'rgba(6, 5, 15, 0.9)'
                }}>
                <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-4">
                    <Link href={`/roles/${project.roles}`} className="flex items-center gap-2 text-sm font-medium text-[#8b7da8] transition-all hover:gap-3">
                        ← Back To Projects
                    </Link>
                    <div className="h-4 w-px bg-fuchsia-600/30" />
                    <span className="font-mono text-xs tracking-[0.12em]"
                        style={{
                            color: project.color
                        }}>
                        {project.period}
                    </span>
                </div>
            </div>
            {/* Hero */}
            <section className="relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0"
                    style={{
                        background: `radial-gradient(ellipse 60% 50% at 50% 0%, ${project.color}20, transparent 70%)`
                    }}/>
                <div className="absolute bottom-0 left-0 right-0 h-px"
                    style={{
                        background: `linear-gradient(to right, transparent, ${project.color}40), transparent`
                    }}/>
                <div className="relative mx-auto max-w-5xl px-6 py-16">
                    {/* Duration */}
                    <div className="mb-6 inline-flex rounded-full px-3 py-1.5 font-mono text-xs tracking-[0.12em]"
                        style={{
                            background: `${project.color}15`,
                            border: `1px solid ${project.color}40`,
                            color: project.color,
                            animation: 'slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both'
                        }}>
                        {project.duration}
                    </div>
                    <h1 className="mb-4 bg-clip-text font-(family-name:--font-display) text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-tight text-transparent"
                        style={{
                            backgroundImage: `linear-gradient(135deg, #f0eeff, ${project.color})`,
                            animation: 'slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.05 both'
                        }}>
                        {project.title}
                    </h1>
                    <p className="mb-10 max-w-2xl text-lg leading-relaxed text-[#8b7da8]"
                        style={{
                            animation: 'slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both'
                        }}>
                        {project.subtitle}
                    </p>
                    {/* Impact Tiless */}
                    <div className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {project.impact.map((item, index) => (
                            <div key={item} className="rounded-xl p-4 text-center"
                                style={{
                                    background: `${project.color}10`,
                                    border: `1px solid ${project.color}25`,
                                    animation: `slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)${0.15 + index * 0.05}s both`
                                }}>
                                <div className="font-(family-name:--font-display) text-sm font-bold"
                                    style={{
                                        color: project.color
                                    }}>
                                    {item}
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span key={tech} className="rounded-full bg-[#0e0c1e] px-3 py-1.5 font-mono text-xs text-[#c4b5fd]"
                                style={{
                                    border: `1px solid ${project.color}30`
                                }}>
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
            {/* Main */}
            <main className="mx-auto max-w-5xl px-6 py-12">
                {/* Tabs */}
                <div className="mb-10 flex w-fit gap-1 rounded-xl border border-fuchsia-600/15 bg-[#0e0c1e] p-1">
                    {tabs.map((tab) => (
                        <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)}
                            className="rounded-lg px-5 py-2.5 font-(family-name:--font-display) text-sm font-semibold transition-all duration-300"
                            style={{
                                background: activeTab === tab.id ? project.color : 'transparent',
                                color: activeTab === tab.id ? '#ffffff' : '#8b7da8',
                                boxShadow: activeTab === tab.id ? `0 0 20px ${project.color}50` : 'none'
                            }}>
                            {tab.label}
                        </button>
                    ))}
                </div>
                {/* OVERVIEW */}
                {activeTab === 'overview' && (
                    <div key='overview' className="grid grid-cols-1 gap-12 lg:grid-cols-2"
                        style={{
                            animation: 'tab-content-in 0.4s ease both'
                        }}>
                        <div>
                            <h2 className="mb-4 font-(family-name:--font-display) text-2xl font-bold text-[#f0eeff]">About This Project</h2>
                            <p className="leading-8 text-[#8b7da8]">{project.description}</p>
                        </div>
                        <ProjectMilestones project={project} />
                    </div>
                )}
                {/* TASKS */}
                {activeTab === 'tasks' && (
                    <div key='tasks' className="space-y-3"
                        style={{
                            animation: 'tab-content-in 0.4s ease both'
                        }}>
                        {project.responsibilities.map((task, index) => (
                            <div key={task} className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#0e0c1e] p-5">
                                <span className="font-mono text-xs"
                                    style={{
                                        color: project.color
                                    }}>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <p className="text-sm leading-relaxed text-[#c4b5fd]">{task}</p>
                            </div>
                        ))}
                    </div>
                )}
                {/* IMPACT*/}
                {activeTab === 'impact' && (
                    <div key='impact' className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                        style={{
                            animation: 'tab-content-in 0.4s ease both'
                        }}>
                        {project.impact.map((impact) => (
                            <div key={impact} className="rounded-2xl border bg-[#0e0c1e] p-6"
                                style={{
                                    borderColor: `${project.color}30`
                                }}>
                                <div className="mb-4 h-2 w-2 roundeed-full"
                                    style={{
                                        background: project.color,
                                        boxShadow: `0 0 12px ${project.color}`
                                    }}/>
                                <p className="font-(family-name:--font-display) text-lg font-semibold text-[#f0eeff]">{impact}</p>
                            </div>
                        ))}
                    </div>
                )}
                {/* Screenshots */}
                <ProjectGallery images={project.screenshots ?? []} title={project.title} color={project.color} />
                {/* Links */}
                {project.links && project.links.length > 0 && (
                    <section className="mt-20 border-t border-white/10 pt-10">
                        <p className="mb-5 font-mono text-xs tracking-[0.15em]"
                            style={{
                                color: project.color
                            }}>
                            EXPLORE THE PROJECT
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {project.links.map((link) => (
                                <Link key={link.url} href={link.url} target="_blank" rel="noreferrer"
                                    className="rounded-full px-6 py-3 font-(family-name:--font-display) text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-1"
                                    style={{
                                        background: `linear-gradient(135deg, ${project.color}, ${project.accentColor})`,
                                        boxShadow: `0 0 24px ${project.color}30`
                                    }}>
                                    {link.label} ↗
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}
