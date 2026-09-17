'use client';

import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const reducedMotion = useReducedMotion();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    if (reducedMotion) {
        return null;
    }

    return (
        <motion.div aria-hidden='true' 
            className="fixed left-0 right-0 top-0 z-100 h-0.5 origin-left"
            style={{
                scaleX,
                background: 'linear-gradient(90deg, #c026d3, #818cf8, #22d3ee, #34d399)'
            }}/>
    );
}