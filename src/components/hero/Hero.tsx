'use client';

import { ArrowDown, ArrowRight, GitHub, LinkedIn, Discord } from "@deemlol/next-icons";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import DeveloperScene from "./DeveloperScene";
import Typewriter from "./Typewriter";
import Link from "next/link";

export default function Hero() {
    const reduceMotion = useReducedMotion();
    const heroContainer: Variants = {
        hidden: {},
        visible: {
            transition: {
                delayChildren: 0.15,
                staggerChildren: 0.1
            }
        }
    }
    const heroItem: Variants = {
        hidden: {
            opacity: 0,
            y: 25
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    }

    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: [
            'start start',
            'end start'
        ]
    });

    const sceneY = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, -45]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0]);
    return (
        <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-28" ref={heroRef}>
            {/* Background */}
            <div className="absolute inset-0 bg-[#06050f]" />
            <div className="hero-grid absolute inset-0 opacity-70" />
            <div className="absolute left-[55%] top-[22%] h-125 w-125 rounded-full bg-fuchsia-600/10 blur-[140px]" />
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
                        style={{ left: `${5 + index * 22}%`, top: "-30px", animation: `code-rain ${9 + index * 1.4}s linear ${index * 1.2}s infinite` }}>
                        {text}
                    </span>
                ))}
            </div>
            <div className="relative z-20 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
                {/* Copy */}
                <motion.div
                    initial={reduceMotion ? false : 'hidden'}
                    animate='visible'
                    variants={heroContainer}
                    style={reduceMotion ? undefined : { y: textY, opacity: heroOpacity }}
                    className="order-2 lg:order-1">
                    <motion.div
                        variants={heroItem}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/20 bg-fuchsia-500/6 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fuchsia-300">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                            <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        Available For Job Opportunities
                    </motion.div>

                    <motion.p variants={heroItem} className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-400 sm:text-sm">
                        Web Developer + Designer
                    </motion.p>

                    <motion.h1 variants={heroItem} className="mb-6 font-(family-name:--font-display) text-[clamp(3.5rem,9vw,7.2rem)] font-black leading-[0.83] tracking-[-0.055em]">
                        <span className="block text-white">Amanda</span>
                        <span className="gradient-text block">Hezekiah</span>
                    </motion.h1>

                    <motion.div variants={heroItem}>
                        <Typewriter />
                    </motion.div>

                    <motion.p variants={heroItem} className="mt-7 max-w-xl text-base leading-8 text-white/50 sm:text-lg">
                        I build expressive digital experiences across frontend developemnt, full-stack systems, UI/UX design, and visual design.
                    </motion.p>

                    <motion.div variants={heroItem}>
                        {/* CTAs (Call-to-Action) */}
                        <div className="mt-9 flex flex-wrap gap-4">
                            <motion.a
                                href="/#roles"
                                whileHover={reduceMotion ? undefined : { y: -3, scale: 1.02 }}
                                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                                className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-fuchsia-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(192,38,211,0.28)]">
                                Explore My Work
                                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                            </motion.a>
                            <motion.a
                                href="/#contact"
                                whileHover={reduceMotion ? undefined : { y: -3 }}
                                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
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
                            <Link href='https://www.linkedin.com/in/amanda-hezekiah' target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <LinkedIn size={19} className="text-white transition hover:text-fuchsia-300"/>
                            </Link>
                            <Link href='https://github.com/ahezekiah' target="_blank" rel="noreferrer" aria-label="GitHub" >
                                <GitHub size={19} className="text-white transition hover:text-cyan-300"/>
                            </Link>

                            <Link href='https://discord.com/users/867177172502446080' target="_blank" rel="noreferrer" aria-label="Discord">
                                <Discord size={19} className="text-white transition hover:text-fuchsia-300"/>
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div aria-hidden='true'
                        className="pointer-events-none absolute left-[15%] top-[25%] h-72 w-72 rounded-full bg-[#c026d3]/10 blur-[100px]"
                        animate={reduceMotion ? undefined : {
                            x: [0, 40, -20, 0],
                            y: [0, -30, 20, 0],
                            scale: [1, 1.15, 0.95, 1]
                        }}
                        transition={{
                            duration: 14,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }} />
                    <motion.div aria-hidden='true'
                        className="pointer-events-none absolute bottom-[15%] right-[10%] h-64 w-64 rounded-full bg-[#22d3ee]/10 blur-[110px]"
                        animate={reduceMotion ? undefined : {
                            x: [0, -35, 25, 0],
                            y: [0, 25, -20, 0],
                        }}
                        transition={{
                            duration: 17,
                            repeat: Infinity,
                            ease: 'easeInOut'
                        }} />
                </motion.div>
                {/* Developer Visual */}
                <motion.div className="order-1 lg:order-2"
                    style={reduceMotion ? undefined : { y: sceneY }}>
                    <DeveloperScene />
                </motion.div>
            </div>
            <motion.div initial={reduceMotion ? false : {opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0}} transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.9}}
                className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 lg:block">
                {/* Scroll Indicator */}
                <motion.a
                    href="#roles"
                    animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
                    aria-label="Scroll to Roles Section"
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex cursor-pointer flex-col items-center gap-2 text-white/40 transition-colors hover:text-fuchsia-300">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em]">Scroll</span>
                    <ArrowDown size={16} />
                </motion.a>
            </motion.div>
        </section>
    );
}