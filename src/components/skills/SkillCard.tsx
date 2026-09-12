'use client';

import type { Skill } from "@/types/portfolio";

interface SkillCardProps {
    skill: Skill;
    color: string;
    active: boolean;
    index: number;
    onClick: () => void;
}

export default function SkillCard({ skill, color, active, index, onClick }: SkillCardProps) {
    return (
        <button type='button' onClick={onClick}
            className="group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer"
            style={{
                background: active ? `${color}12` : '#0e0c1e',
                borderColor: active ? `${color}90` : 'rgba(192, 38, 211, 0.15',
                boxShadow: active ? `0 15px 40px ${color}20` : 'none',
                transform: active ? 'translateY(-3px)' : 'translate(0)',
                animation: `slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1)${index * 0.05}s both`
            }}>
            <div className="absolute inset-x-0 top-0 h-px"
                style={{
                    background: `linear-gradient(to right, transparent, ${color}, transparent)`,
                    opacity: active ? 1 : 0
                }} />
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h4 className="mb-2 text-lg font-bold transition-colors"
                        style={{
                            color: active ? color : '#f0eeff'
                        }}>
                        {skill.name}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#8b7ad8]">
                        {skill.description}
                    </p>
                </div>
                <span className="font-mono text-lg transition-transform group-hover:translate-x-1"
                    style={{
                        color
                    }}>
                    →
                </span>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-xs text-[#8b7da8]">Used In</span>
                <span className="font-mono text-xs"
                    style={{
                        color
                    }}>
                    {skill.projects.length}{' '}{skill.projects.length === 1 ? 'project' : 'projects'}
                </span>
            </div>
        </button>
    );
}