'use client';

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    stagger?: number;
}

export default function Stagger({ children, className, delay = 0.1, stagger = 0.08 }: StaggerProps) {
    const reducedMotion = useReducedMotion();

    if (reducedMotion) {
        return (
            <div className={className}>
                {children}
            </div>
        );
    }

    return (
        <motion.div className={className} initial='hidden' whileInView='visible'
            viewport={{
                once: true,
                amount: 0.15
            }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        delayChildren: delay,
                        staggerChildren: stagger
                    }
                }
            }}>
            {children}
        </motion.div>
    );
}