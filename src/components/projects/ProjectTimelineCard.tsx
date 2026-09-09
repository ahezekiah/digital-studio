'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Project } from '@/types/portfolio';

interface ProjectTimelineCardProps {
    project: Project;
    index: number;
    accentColor: string;
}

export default function ProjectTimelineCard({ project, index, accentColor }: ProjectTimelineCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <div className='relative'
            style={{
                animation: `slide-in-left 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s both`,
            }}>
            {/* Timeline Dot */}
            <div className='absolute -left-10 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2'
                style={{
                    borderColor: accentColor,
                    background: hovered ? accentColor : '#06050f',
                    boxShadow: `0 0 12px ${accentColor}60`,
                    transition: 'all 0.3s ease',
                    animation: `dot-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s both`,
                }}>
                {hovered && (
                    <div className='h-1.5 w-1.5 rounded-full bg-[#06050f]' />
                )}
            </div>
            {/* Date */}
            <div className='mb-3 font-mono text-xs tracking-[0.12em]'>
                {project.period}
                {" · "}
                {project.duration}
            </div>
            <Link href={`/projects/${project.slug}`} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
                className='block overflow-hidden rounded-2xl'
                style={{
                    background: '#0e0c1e',
                    border: `1px solid ${hovered ? `${accentColor}50` : 'rgba(192, 38, 211, 0.15)'}`,
                    boxShadow: hovered ? `0 12px 40px ${accentColor}20` : 'none',
                    transform: hovered ? 'translateX(8px)' : 'translateX(0)',
                    transition: 'all 0.3s ease',
                }}>
                {/* Gradient Bar */}
                <div className='h-1'
                    style={{
                        background: `linear-gradient(to right, ${project.color}, ${project.accentColor})`
                    }} />
                <div className='p-6'>
                    {/* Header */}
                    <div className='mb-3 flex items-center justify-between gap-4'>
                        <div>
                            <h3 className='mb-1 font-(family-name:--font-display) text-xl font-bold'
                                style={{
                                    color: hovered ? project.color : '#f0eeff',
                                    transition: 'color 0.3s ease',
                                }}>
                                {project.title}
                            </h3>
                            <p className='text-sm leading-relaxed text-[#8b7da8]'>
                                {project.subtitle}
                            </p>
                        </div>
                        {/* Arrow */}
                        <div className='mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full'
                            style={{
                                background: `${project.color}20`,
                                border: `1px solid ${project.color}40`,
                                transform: hovered ? 'rotate(45deg)' : 'rotate(0deg)',
                                transition: 'transform 0.3s ease',
                            }}>
                            <span style={{ color: project.color }}>↗</span>
                        </div>
                    </div>
                    {/* Resume-Style Tasks */}
                    <div className='mb-5 space-y-2'>
                        {project.responsibilities.slice(0, 3).map((task, taskIndex) => (
                            <div key={taskIndex} className='flex items-start gap-2'>
                                <span className='mt-0.5 shrink-0 text-sm'
                                    style={{ color: accentColor }}>
                                    ▸
                                </span>
                                <span className='text-sm leading-relaxed text-[#8b7da8]'>
                                    {task}
                                </span>
                            </div>
                        ))}
                        {project.responsibilities.length > 3 && (
                            <div className='font-mono text-xs'
                                style={{
                                    color: accentColor,
                                    opacity: 0.7
                                }}>
                                + {project.responsibilities.length - 3}{" "}more task(s)
                            </div>
                        )}
                    </div>
                    {/* Technologies */}
                    <div className='flex flex-wrap gap-2'>
                        {project.technologies.slice(0, 5).map((tech) => (
                            <span key={tech} className='rounded-full px-2.5 py-1 font-mono text-xs'
                                style={{
                                    background: `${project.color}15`,
                                    border: `1px solid ${project.color}30`,
                                    color: '#c4b5fd'
                                }}>
                                {tech}
                            </span>
                        ))}
                        {project.technologies.length > 5 && (
                            <div className='rounded-full px-2.5 py-1 font-mono text-xs'
                                style={{
                                    color: accentColor,
                                    opacity: 0.7
                                }}>
                                    + {project.technologies.length - 5}
                            </div>
                        )}
                    </div>
                </div>
            </Link>
        </div>
    );
}