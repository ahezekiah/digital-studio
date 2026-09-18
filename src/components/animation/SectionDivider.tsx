'use client';

import { motion, useReducedMotion } from "motion/react";

export default function SectionDivider() {
    const reduceMotion = useReducedMotion();

    return (
        <div aria-hidden='true' className="mx-auto max-6xl px-6">
            <motion.div initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="h-px origin-center"
            style={{
                background: `linear-gradient(to right, transparent, rgba(192, 38, 211, 0.45), rgba(129, 140, 248, 0.35), transparent)`
            }}/>
        </div>
    );
}