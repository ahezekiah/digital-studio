'use client';

import { ArrowDown, ArrowRight, GitHub, LinkedIn, Discord } from "@deemlol/next-icons";
import { motion, useReducedMotion } from "motion/react";
import DeveloperScene from "./DeveloperScene";
import Typewriter from "./Typewriter";
import Link from "next/link";

export default function Hero() {
    const reduceMotion = useReducedMotion();

    return (
        <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28">
            {/* Background */}
            <div className="absolute inset-0 bg-[#06050f]"/>
            <div className="hero-grid absolute inset-0 opacity-70"/>
            <div className="absolute left-[55%] top-[22%] h-125 w-125 rounded-full bg-fuchsia-600/10 blur-[140px]"/>
            <div className="absolute left-[-15%] top-[55%] h-112.5 w-112.5 rounded-full bg-violet-700/[0.07] blur-[130px]" />
            {/* Decorative Code Rain */}
            <div className="pointer-events-none absolute inset-0 hidden overflow-hidden font-mono text-[10px] text-fuchsia-400/10 lg:block">
                {[
                    "const create = () => build();",
                    "npm run deploy",
                    "<Portfolio />",
                    "git push origin main",
                    "design → code",
                ].map((text, index) => (
                    <span 
                        key={index}
                        className="absolute whitespace-nowrap"
                        style={{ left: `${5 + index * 22}%`, top: "-30px", animation: `code-rain ${9 + index * 1.4}s linear ${index * 1.2}s infinite`}}>
                            {text}
                    </span>
                ))}
            </div>
            <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
                {/* Copy */}
                <motion.div
                    initial={reduceMotion ? undefined : { opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="order-2 lg:order-1">
                        <motion.div
                            initial={reduceMotion ? undefined : { opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/6 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fuchsia-300">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50"/>
                                    <span className="relative h-2 w-2 rounded-full bg-emerald-400"/>
                                </span>
                                Available For Job Opportunities
                        </motion.div>
                        <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-400 sm:text-sm">
                            Web Developer + Designer
                        </p>
                        <h1 className="mb-6 font-(family-name:--font-display) text-[clamp(3.5rem,9vw,7.2rem)] font-black leading-[0.83] tracking-[-0.055em]">
                            <span className="block text-white">Amanda</span>
                            <span className="gradient-text block">Hezekiah</span>
                        </h1>
                        <Typewriter />
                        <p className="mt-7 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                            I build expressive digital experiences across frontend developemnt, full-stack systems, UI/UX design, and visual design.
                        </p>
                        {/* CTAs (Call-to-Action) */}
                        <div className="mt-9 flex flex-wrap gap-4">
                            <motion.a
                                href="/#roles"
                                whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                                whileTap={{ scale: 0.97}}
                                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-fuchsia-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(192,38,211,0.28)]">
                                    Explore My Work
                                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1"/>
                            </motion.a>
                            <motion.a
                                href="/#contact"
                                whileHover={reduceMotion ? undefined : { y: -3 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center rounded-full border border-white/10 bg-white/3 px-6 py-3.5 text-sm font-semibold text-white/80 backdrop-blur transition hover:border-fuchsia-400/30 hover:bg-white/6 hover:text-white">
                                Contact Me
                            </motion.a>
                        </div>
                        {/* Social Links */}
                        <div className="mt-10 flex items-center gap-5">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
                                Find Me
                            </span>
                            <div className="h-px w-10 bg-white/10" />
                            <Link href='https://www.linkedin.com/in/amanda-hezekiah' target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white/40 transition hover:text-fuchsia-300">
                                <LinkedIn size={19} />
                            </Link>
                            <Link href='https://github.com/ahezekiah' target="_blank" rel="noreferrer" aria-label="GitHub" className="text-white/40 transition hover:text-cyan-300">
                                <GitHub size={19} />
                            </Link>
                            
                            <Link href='https://discord.com/users/867177172502446080' target="_blank" rel="noreferrer" aria-label="Discord" className="text-white/40 transition hover:text-fuchsia-300">
                                <Discord size={19} />
                            </Link>
                        </div>
                </motion.div>
                {/* Developer Visual */}
                <div className="order-1 lg:order-2">
                    <DeveloperScene />
                </div>
            </div>
            {/* Scroll Indicator */}
            <motion.a
                href="/#roles"
                animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut'}}
                className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/25 lg:flex">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em]">Scroll</span>
                <ArrowDown size={16} />
            </motion.a>
        </section>
    );
}