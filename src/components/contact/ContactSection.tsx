'use client';

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, GitHub, LinkedIn, Download, Mail, Discord } from "@deemlol/next-icons";
import { contactLinks, type ContactLink } from "@/data/contact";

const iconMap = {
    email: Mail,
    github: GitHub,
    linkedin: LinkedIn,
    discord: Discord,
    resume: Download
}

function ContactCard({ link, index }: { link: ContactLink; index: number; }) {
    const Icon = iconMap[link.type];
    const external = link.type === 'github' || link.type === 'linkedin';
    const download = link.type === 'resume';

    return (
        <motion.a href={link.href} target={external || download ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined} initial={{ opacity: 0, y: 25}}
            whileInView={{ opacity: 1, y: 0}} viewport={{ once: true, amount: 0.3}}
            transition={{ duration: 0.5, delay: index * 0.08 }} whileHover={{ y: -5}}
            className="group relative overflow-hidden rounded-2xl border p-6"
            style={{
                background: '#0e0c1e',
                borderColor: 'rgba(192, 38, 211, 0.15)'
            }}>
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(circle at 0% 0%, rgba(192, 38, 2111, 0.13), transparent 55%)`
                }}/>
            <div className="relative flex items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                        color: '#c026d3',
                        background: 'rgba(192,38, 211, 0.1)'
                    }}>
                    <Icon size={21}/>
                </div>
                <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-[#8b7da8]">{link.label}</p>
                    <p className="mt-1 truncate font-semibold text-[#f0eeff]">{link.value}</p>
                </div>
                <ArrowUpRight size={18} 
                    className="shrink-0 text-[#8b7da8] transition-all duration-300 group-hover:-translate-y-1 group-hover:-translate-x-1 group-hover:text-[#c036d3]"/>
            </div>
        </motion.a>
    );
}

export default function ContactSection() {
    const reduceMotion = useReducedMotion();
    return (
        <section id="contact" className="relative overflow-hidden px-6 pb-16 pt-28">
            <div className="pointer-events-none absolute inset-0"
                style={{
                    background: `radial-gradient(ellipse 60% 50% at 50% 70%, rgba(192, 38, 211, 0.12), transparent 70%),
                        radial-gradient(ellipse 35% 35% at 20% 80%, rgba(34, 211, 238, 0.07), transparent 70%),
                        radial-gradient(ellipse 35% 35% at 80% 80%, rgba(244, 114, 182, 0.06), transpaarent 70%)`
                }}/>
            <div className='relative mx-auto max-w-6xl'>
                <motion.div className="text-center" initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}>
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-2"
                        style={{
                            background: 'rgba(52, 211, 153, 0.08)',
                            borderColor: 'rgba(52, 211, 153, 0.25)'
                        }}>
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-50"/>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34d399]"/>
                        </span>
                        <span className="font-mono text-xs text-[#34d399]">OPEN TO OPPORTUNITIES</span>
                    </div>
                    <p className="mb-3 font-mono text-sm"
                        style={{
                            color: '#c026d3',
                            letterSpacing: '0.2em'
                        }}>
                        {'// Let\'s Build Something'}
                    </p>
                    <h2 className="mx-auto max-w-4xl font-black leading-[0.95]"
                        style={{
                            fontFamily: 'var(--font-outfit)',
                            fontSize: 'clamp(3rem, 8vw, 6rem)',
                            background: 'linear-gradient(135deg, #f0eeff 0%, #c4b5fd 45%, #c026d3 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                        Have A Project Or Opportunity In Mind?
                    </h2>
                    <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#8b7da8] md:text-lg">
                        I&apos;m interested in opportunities where I can contribute across frontend development,
                        mobile development, full-stack systems, UI/UX and digital design.
                    </p>
                </motion.div>
                <div className="mt-14 grid gap-4 sm:grid-cols-2">
                    {contactLinks.map((link, index) => (
                        <ContactCard key={`${link.type}-${link.label}-${link.href}`} link={link} index={index}/>
                    ))}
                </div>
                <motion.div className="mt-10 flex justify-center"
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                    <motion.a href={contactLinks.find((link) => link.type === 'email')?.href}
                        className="group inline-flex items-center gap-3 rounded-full px-8 py-4 font-bold text-white transition-transform duration-300 hover:-translate-y-1"
                        style={{
                            background: 'linear-gradient(135deg, #c026d3, #7c3aed)',
                            boxShadow: '0 0 35px rgba(192, 38, 211, 0.3)'
                        }}
                        whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.97}} 
                        animate={reduceMotion ? undefined : {
                            boxShadow: [
                                '0 0 30px rgba(192, 38, 211, 0.25)',
                                '0 0 50px rgba(192, 38, 211, 0.45)',
                                '0 0 30px rgba(192, 38, 211, 0.25)',
                            ]
                        }}
                        transition={{
                            boxShadow: {
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut'
                            }
                        }}>
                        <Mail size={18}/>
                        Let&apos;s Talk
                        <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"/>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}