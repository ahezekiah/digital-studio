'use client';

import { useMemo, useState } from "react";
import { skillCategories, skills } from "@/data/skills";
import { projects } from "@/data/projects";
import type { Skill, SkillCategory } from "@/types/portfolio";
import SkillCard from "./SkillCard";
import SkillProjectPanel from "./SkillProjectPanel";
import { AnimatePresence, motion } from "motion/react";

export default function SkillsSection() {
    const [activeCategory, setActiveCategory] = useState<SkillCategory>('frontend');
    const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
    const activeCategoryData = skillCategories.find((category) => category.id === activeCategory)!;
    const filteredSkills = useMemo(() => skills.filter((skill) => skill.category === activeCategory), [activeCategory]);
    const linkedProjects = useMemo(() => {
        if (!selectedSkill) {
            return [];
        }
        return projects.filter((project) => selectedSkill?.projects.includes(project.slug));
    }, [selectedSkill]);

    function changeCategory(category: SkillCategory) {
        setActiveCategory(category);
        setSelectedSkill(null);
    }

    return (
        <section id="skills" className="relative overflow-hidden px-6 py-24">
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(eliipse 70% 50% at 50% 50%), ${activeCategoryData.color}10 0%, transparent 70%`
                }} />
            <div className="relative mx-auto max-w-7xl">
                <div className="mb-14 text-center">
                    <p className="mb-3 text-mono text-sm"
                        style={{
                            color: activeCategoryData.color,
                            letterSpacing: '0.2em'
                        }}>
                        {'// My Skillset'}
                    </p>
                    <h2 className="mb-4 inline-block bg-clip-text pb-1 font-black text-transparent"
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                            backgroundImage: `linear-gradient(135deg, #f0eeff, ${activeCategoryData.color})`,
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                        Skills &amp; Expertise
                    </h2>
                    <p className="mx-auto max-w-xl text-[#8b7da8]">
                        Explore the technologies and design tools that I use, then select a skill to see where I have applied it.
                    </p>
                </div>
                <div className="mb-12 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Skill Categories">
                    {skillCategories.map((category) => {
                        const active = activeCategory === category.id;
                        return (
                            <button key={category.id} type="button" role="tab" aria-selected={active} onClick={() => changeCategory(category.id)}
                                className="flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm text-semibold transition-all duration-300 cursor-pointer"
                                style={{
                                    background: active ? category.color : '#0e0c1e',
                                    color: active ? '#ffffff' : '#8b7da8',
                                    borderColor: active ? category.color : 'rgba(192, 38, 211, 0.2)',
                                    boxShadow: active ? `0 0 25px ${category.color}50` : 'none'
                                }}>
                                <span className="font-mono" aria-hidden='true'>{category.icon}</span>
                                {category.shortLabel}
                            </button>
                        );
                    })}
                </div>
                <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr]">
                    <div>
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <div>
                                <p className="font-mono text-xs uppercase"
                                    style={{
                                        color: activeCategoryData.color,
                                        letterSpacing: '0.15em'
                                    }}>
                                    {activeCategoryData.label}
                                </p>
                                <h3 className="mt-2 text-2xl font-bold text-[#f0eeff]">
                                    {filteredSkills.length}{' '}Skills
                                </h3>
                            </div>
                            <span className="text-xs text-[#8b7da8]">
                                Select A Skill
                            </span>
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.div className="grid gap-4 sm:grid-cols-2" key={activeCategory}
                                initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                                {filteredSkills.map((skill, index) => (
                                    <SkillCard key={skill.name}
                                        skill={skill} color={activeCategoryData.color}
                                        active={selectedSkill?.name === skill.name}
                                        index={index} onClick={() => setSelectedSkill(skill)} />
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                    <SkillProjectPanel skill={selectedSkill} projects={linkedProjects} color={activeCategoryData.color} />
                </div>
            </div>
        </section>
    );
}