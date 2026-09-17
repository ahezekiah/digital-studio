'use client';

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, fadeDown, fadeLeft, fadeRight, scaleIn } from "@/lib/animations";

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';

interface RevealProps {
    children: ReactNode;
    direction?: RevealDirection;
    delay?: number;
    amount?: number;
    once?: boolean;
    className?: string;
}

const variants: Record<RevealDirection, Variants> = {
    up: fadeUp,
    down: fadeDown,
    left: fadeLeft,
    right: fadeRight,
    scale: scaleIn
};

export default function Reveal({ children, direction = 'up', delay = 0, amount = 0.2, once = true, className }: RevealProps) {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) {
        return (
            <div className={className}>
                {children}
            </div>
        );
    }

    return (
        <motion.div className={className}
            variants={{
                hidden: variants[direction].hidden,
                visible: {
                    ...(variants[direction].visible as object),
                    transition: {
                        duration: 0.65,
                        delay,
                        ease: [0.16, 1, 0.3, 1]
                    }
                }
            }} initial='hidden' whileInView='visible' transition={{ delay }}
            viewport={{
                once, amount
            }}>
            {children}
        </motion.div>
    );
}