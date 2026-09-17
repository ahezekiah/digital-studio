'use client';

import { motion } from "motion/react";
import { ArrowUpRight, GitHub, LinkedIn, Download, Mail } from "@deemlol/next-icons";
import { contactLinks, type ContactLink } from "@/data/contact";

const iconMap = {
    email: Mail,
    github: GitHub,
    linkedin: LinkedIn,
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
    return (
        <section id="contact" className="relative overflow-hidden px-6 pb-16 pt-28">
            
        </section>
    );
}