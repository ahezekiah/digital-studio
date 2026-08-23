'use client';

import { motion, useReducedMotion } from "motion/react";

const leftCode = [
    "const portfolio = {",
    '   developer: "Amanda",',
    '   focus: "Frontend",',
    '   design: "UI/UX",',
    "};",
    "",
    "function create() {",
    "   return imagination",
    "       .map(build)",
    "       .filter(impact);",
    "}",
];

const rightCode = [
    "<main>",
    '   <Hero animated />',
    '   <Projects />',
    '   <Skills />',
    '   <Contact />',
    "</main>",
    "",
    "npm run build",
    "✓ compiled",
];

const centerCode = [
    "interface Creator {",
    "   code: boolean;",
    "   design: boolean;",
    "   curiosity: number;",
    "}",
    "",
    "const amanda =",
    "   new Creator();",
];

function CodeLines({ lines, color = 'cyan' }: { lines: string[]; color?: 'cyan' | 'pink' | 'purple' }) {
    const colorClass = {
        cyan: 'text-cyan-300/75',
        pink: 'text-pink-300/75',
        purple: 'text-purple-300/75'
    }[color];

    return (
        <div className={`font-mono text-[7px] leading-[1.65] sm:text-[8px] ${colorClass}`}>
            {lines.map((line, index) => (
                <div key={`${line}-${index}`} className="whitespace-pre">
                    {line || "\u00A0"}
                </div>
            ))}
        </div>
    );
}

function Monitor({ className, lines, color} : { className?: string; lines: string[]; color?: 'cyan' | 'pink' | 'purple' }) {
    return (
        <div className={`absolute ${className ?? ""}`}>
            {/* Screen */}
            <div className="monitor-screen relative overflow-hidden rounded-lg border border-white/10 bg-[#090d18] p-2 shadow-2xl">
                {/* Browser Dots */}
                <div className="mb-2 flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-pink-400/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-300/70" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300/70" />
                </div>
                <CodeLines lines={lines} color={color} />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-cyan-300/3 via-transparent to-purple-400/5" />
            </div>
            {/* Neck */}
            <div className="mx-auto h-6 w-2.5 bg-linear-to-b from-slate-500 to-slate-700" />
            {/* Stand */}
            <div className="mx-auto h-1.5 w-14 rounded-full bg-slate-600" />
        </div>
    );
}

export default function DeveloperScene() {
    const reduceMotion = useReducedMotion();

    const particles = [
        {
            x: '8%',
            y: '18%',
            delay: 0
        },
        {
            x: '21%',
            y: '11%',
            delay: 0.8
        },
        {
            x: '84%',
            y: '20%',
            delay: 1.4
        },
        {
            x: '92%',
            y: '46%',
            delay: 0.5
        },
        {
            x: '12%',
            y: '64%',
            delay: 1.8
        },
        {
            x: '78%',
            y: '72%',
            delay: 0.2
        },
        {
            x: '58%',
            y: '8%',
            delay: 2.1
        },
        {
            x: '39%',
            y: '82%',
            delay: 1.2
        },
    ];

    return (
        // WILL BE REPLACED WITH RIVE ANIMATIONS
        <motion.div 
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.94, y:30 }} 
            animate={{ opacity: 1, scale: 1, y: 0}} 
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1]}} 
            className="relative mx-auto aspect-square w-full max-w-162.5">
            {/* Big Ambient Glow */}
            <motion.div 
                animate={reduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.4, 0.65, 0.4] }} 
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} 
                className="absolute lest-1/2 top-[46%] h-[55%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-[80px]"/>
            {/* Secondary Glow */}
            <div className="absolute left-[58%] top-[34%] h-[40%] w-[40%] rounded-full bg-cyan-400/10 blur-[70px]" />
            {/* Particles */}
            {particles.map((particle, index) => (
                <motion.span 
                    key={index} 
                    className={`absolute h-1 w-1 rounded-full ${index % 2 === 0 ? 'bg-fuchsia-400' : 'bg-cyan-300'}`} 
                    style={{ left: particle.x, top: particle.y}} 
                    animate={reduceMotion ? undefined : { y: [0, -15, 0], opacity: [0.25, 0.9, 0.25], scale: [0.8, 1.4, 0.8]}} 
                    transition={{ duration: 3 + (index % 3), delay: particle.delay, repeat:Infinity, ease: 'easeInOut'}}/>
            ))}
            {/* Floor Glow */}
            <div className="absolute bottom-[11%] left-1/2 h-12 w-[75%] -translate-x-1/2 rounded-[50%] bg-purple-500/15 blur-2xl"/>
            {/* Monitor Setup */}
            <Monitor className="left-[8%] top-[20%] w-[30%] -rotate-3" lines={leftCode} color="cyan"/>
            <Monitor className="left-[35%] top-[12%] z-10 w-[32%]" lines={centerCode} color="purple"/>
            <Monitor className="right-[5%] top-[21%] w-[30%] rotate-3" lines={rightCode} color="pink"/>
            {/* Desk */}
            <div className="absolute bottom-[24%] left-1/2 z-20 h-4 w-[90%] -translate-x-1/2 rounded-lg bg-linear-to-b from-[#342542] to-[#17101f] shadow-[0_18px_40px_rgba(0,0,0,0.55)]" />
            {/* Desk Legs */}
            <div className="absolute bottom-[6%] left-[14%] z-0 h-[20%] w-3 bg-[#17101f]" />
            <div className="absolute bottom-[6%] left-[14%] z-0 h-[20%] w-3 bg-[#17101f]" />
            {/* Keyboard */}
            <div className="keyboard-glow absolute bottom-[27%] left-1/2 z-30 h-[4%] w-[28%] -translate-x-1/2 -skew-x-6 rounded-md border border-purple-300/20 bg-[#171326] shadow-[0_0_18px_rgba(139,92,246,0.25)]">
                <div className="grid h-full grid-cols-8 gap-0.5 p-1 opacity-40">
                    {Array.from({ length: 24 }).map((_, index) => (
                        <span key={index} className="rounded-[1px] bg-purple-300/40"/>
                    ))}
                </div>
            </div>
            {/* Chair */}
            <div className="absolute bottom-[7%] left-1/2 z-20 h-[34%] w-[27%] -translate-x-1/2 rounded-t-[48%] rounded-b-3xl border border-white/5 bg-linear-to-b from-[#241831] to-[#100b18] shadow-[0_15px_40p_rgba(0,0,0,0.6)]" />
            {/* =============================
                DEVELOPER FROM BEHIND
            ============================= */}
            <motion.div
                animate={reduceMotion ? undefined : { y: [0, -2, 0]}}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut'}}
                className="absolute bottom-[20%] left-1/2 z-40 h-[43%] w-[34%] -translate-x-1/2">
                    {/* Torso */}
                    <div className="absolute bottom-0 left-1/2 h-[58%] w-[72%] -translate-x-1/2 rounded-t-[42%] bg-linear-to-b from-violet-700 via-purple-800 to-[#2f164b] shadow-[0_0_35px_rgba(124,58,237,0.25)]">
                        {/* Hoodie Highlight */}
                        <div className="absolute left-1/2 top-[8%] h-[55%] w-[65%] -translate-x-1/2 rounded-[50%] border-t border-purple-300/15" />
                    </div>
                    {/* Neck */}
                    <div className="absolute left-1/2 top-[30%] h-[15%] w-[22%] -translate-x-1/2 rounded-b-xl bg-[#70442f]"/>
                    {/* Head */}
                    <div className="absolute left-1/2 top-[7%] h-[30%] w-[38%] -translate-x-1/2 rounded-[46%] bg-linear-to-b from-[#81503a] to-[#5e3526]"/>
                    {/* Hair */}
                    <div className="hair-bob absolute left-1/2 top-[1%] h-[32%] w-[48%] -translate-x-1/2 rounded-[48%_48%_44%_44%] bg-[#160d18] shadow-[0_8px_15px_rgba(0,0,0,0.4)]">
                        {/* Bun */}
                        <div className="absolute top-[23%] left-1/2 h-[44%] w-[55%] translate-x-1/2 rounded-full bg-[#120a14]"/>
                        {/* Curl Details */}
                        <div className="absolute bottom-0 left-[8%] h-[35%] w-[22%] rounded-full bg-[#0d080f]"/>
                        <div className="absolute bottom-[-4%] right-[8%] h-[35%] w-[22%] rounded-full bg-[#0d080f]"/>
                    </div>
                    {/* Headphones Band */}
                    <div className="absolute left-1/2 top-[11%] h-[20%] w-[48%] -translate-x-1/2 border-t-full border-[5px] border-b-0 border-slate-800"/>
                    {/* Headphones Left */}
                    <div className="absolute left-[22%] top-[21%] h-[13%] w-[10%] rounded-lg bg-slate-800"/>
                    {/* Headphones Right */}
                    <div className="absolute right-[22%] top-[21%] h-[13%] w-[10%] rounded-lg bg-slate-800"/>
                    {/* Left Arm */}
                    <div className="typing-left-arm absolute bottom-[7%] left-[-4%] h-[13%] w-[48%] rounded-full bg-linear-to-r from-[#693d2b] to-[#81503a]"/>
                    {/* Right Arm */}
                    <div className="typing-right-arm absolute bottom-[7%] right-[-4%] h-[13%] w-[48%] rounded-full bg-linear-to-l from-[#693d2b] to-[#81503a]"/>
                    {/* Left Hand */}
                    <div className="absolute bottom-[3%] left-[9%] h-[8%] w-[18%] rounded-full bg-[#81503a]"/>
                    {/* Right Hand */}
                    <div className="absolute bottom-[3%] right-[9%] h-[8%] w-[18%] rounded-full bg-[#81503a]"/>
            </motion.div>
            {/* Foreground Ambient Lines */}
            <div className="absolute bottom-[20%] left-[8%] h-px w-[20%] bg-linear-to-r from-transparent to-fuchsia-500/40"/>
            <div className="absolute bottom-[20%] right-[8%] h-px w-[20%] bg-linear-to-l from-transparent to-cyan-400/40"/>
        </motion.div>
    );
}