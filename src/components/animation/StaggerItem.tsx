'use client';

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

export default function StaggerItem({ children, className }: StaggerItemProps) {
    return (
        <motion.div className={className}
            variants={{
                hidden: {
                    opacity: 0,
                    y: 30
                },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.55,
                        ease: [0.16, 1, 0.3, 1]
                    }
                }
            }}>
            {children}
        </motion.div>
    );
}