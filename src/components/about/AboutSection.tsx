'use client';

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { aboutData, journey, education } from "@/data/about";

function AboutCard() {
    return (
        <motion.div className="relative overflow-hidden rounded-3xl border p-8"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
            style={{
                background: '#0e0c1e',
                borderColor: 'rgba(192, 38, 211, 0.18)',
                boxShadow: '0 20px 70px rgba(0, 0, 0, 0.25)'
            }}>
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(circle at 0% 0%, rgba(192, 38, 211, 0.12), transparent 45%)`
                }} />
            <div className="relative">
                <p className="mb-4 font-mono text-xs"
                    style={{
                        color: '#c026d3',
                        letterSpacing: '0.15em'
                    }}>
                    WHO I AM
                </p>
                <h3 className="mb-5 text-3xl font-black text-[#f0eeff]">Building Across Code And Design</h3>
                <p className="mb-4 leading-relaxed text-[#8b7da8]">{aboutData.intro}</p>
                <p className="leading-relaxed text-[#8b7da8]">{aboutData.description}</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {aboutData.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/2 p-3">
                            <span className="mt-0.5"
                                style={{
                                    color: '#c026d3'
                                }}>
                                ◆
                            </span>
                            <span className="text-sm text-[#c4b5fd]">{highlight}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

function JourneyTimeline() {
    const timelineRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ 
        target: timelineRef, 
        offset: [
            'start 80%', 
            'end 35%'
        ]
    });
    const timelineProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        mass: 0.4,
        restDelta: 0.001
    })
    return (
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <div className="mb-6">
                <p className="font-mono text-xs"
                    style={{
                        color: '#818cf8',
                        letterSpacing: '0.15em'
                    }}>
                    MY JOURNEY
                </p>
                <h3 className="mt-2 text-3xl font-black text-[#f0eeff]">From The First Code To Building Full Projects.</h3>
            </div>
            <div className="relative pl-10" ref={timelineRef}>
                <div className="absolute bottom-0 left-2.75 top-0 w-px bg-white/8"
                    style={{
                        background: `linear-gradient(to bottom, #c026d3, #818cf8, #34d399, transparent)`
                    }} />
                <motion.div className="absolute bottom-0 left-2.75 top-0 w-px origin-top"
                    style={{
                        scaleY: reduceMotion ? 1 : timelineProgress,
                        background: 'linear-gradient(to bottom, #c026d3, #818cf8, #34d399)',
                        boxShadow: '0 0 14px rgba(192, 38, 211, 0.35)'
                    }}/>
                <div className="space-y-8">
                    {journey.map((item, index) => (
                        <motion.div key={item.year} className="relative"
                            initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}>
                            <div className="absolute -left-8.5 top-1 h-3 w-3 rounded-full"
                                style={{
                                    background: index % 2 === 0 ? '#c026d3' : '#818cf8',
                                    boxShadow: index % 2 === 0 ? '0 0 18px rgba(192, 38, 211, 0.6)' : '0 0 18px rgba(129, 140, 248, 0.6)'
                                }} />
                            <div className="rounded-2xl border p-5"
                                style={{
                                    background: '#0e0c1e',
                                    borderColor: 'rgba(255, 255, 255, 0.06)'
                                }}>
                                <div className="mb-2 flex flex-wrap items-center gap-3">
                                    <span className="font-mono text-xs"
                                        style={{
                                            color: '#818cf8'
                                        }}>
                                        {item.year}
                                    </span>
                                    <span className="text-xs text-[#8b7da8]">/</span>
                                    <h4 className="font-bold text-[#f0eeff]">{item.title}</h4>
                                </div>
                                <p className="text-sm leading-relaxed text-[#8b7da8]">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

function EducationSection() {
    return (
        <div className="mt-20">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
                <div className="mb-7 text-center">
                    <p className="font-mono text-xs"
                        style={{
                            color: '#34d399',
                            letterSpacing: '0.15em'
                        }}>
                        EDUCATION
                    </p>
                    <h3 className="mt-2 text-3xl font-black text-[#f0eeff]">
                        Learning Through Building.
                    </h3>
                </div>
                <div className="mx-auto max-w-3xl">
                    {education.map((item) => (
                        <div key={item.school} className="relative overflow-hidden rounded-3xl border p-7"
                            style={{
                                background: '#0e0c1e',
                                borderColor: 'rgba(52, 211, 153, 0.2)'
                            }}>
                            <div className="absolute left-0 top-0 h-full w-1"
                                style={{
                                    background: 'linear-gradient(to bottom, #34d399, #22d3ee)'
                                }} />
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                                <div>
                                    <h4 className="text-xl font-bold text-[#f0eeff]">{item.school}</h4>
                                    <p className="mt-1 text-[#34d399]">{item.program}</p>
                                </div>
                                <span className="w-fit rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-3 py-1 font-mono text-xs text-[#34d399]">
                                    {item.status}
                                </span>
                            </div>
                            <p className="mt-5 leading-relaxed text-[#8b7da8]">{item.description}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

export default function AboutSection() {
    return (
        <section id="about" className="relative overflow-x-clip px-6 py-24">
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(ellipse 60% 40% at 20% 30%, rgba(192, 38, 211, 0.08), transparent 70%),
                                    radial-gradient(ellipse 50% 40% at 80% 70%, rgba(34, 211, 238, 0.06), transparent 70%)`
                }} />
            <div className="relative mx-auto max-w-7xl">
                <motion.div className="mb-16 text-center"
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
                    <p className="mb-3 font-mono text-sm"
                        style={{
                            color: '#c026d3',
                            letterSpacing: '0.2em'
                        }}>
                        {'// About Me'}
                    </p>
                    <h2 className="gradient-text text-4xl font-black leading-[1.2] md:text-5xl">
                        Developer. Designer. Builder
                    </h2>
                    <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[#8b7da8]">
                        I combine development and design to build digital experiences that are functional, expressive and easy to use.
                    </p>
                </motion.div>
                <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                    <AboutCard />
                    <JourneyTimeline />
                </div>
                <EducationSection /> 
            </div>
        </section>
    );
}