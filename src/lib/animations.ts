import type { Transition, Variants } from "motion/react";

export const easing = [0.16, 1, 0.3, 1] as const;
export const transition: Transition = { duration: 0.65, ease: easing };
export const fadeUp: Variants = {
    hidden: {
        opacity: 0,
        y: 40
    },
    visible: {
        opacity: 1,
        y: 0,
        transition,
    }
};

export const fadeDown: Variants = {
    hidden: {
        opacity: 0,
        y: -30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition,
    }
};

export const fadeLeft: Variants = {
    hidden: {
        opacity: 0,
        y: -50
    },
    visible: {
        opacity: 1,
        y: 0,
        transition,
    }
};

export const fadeRight: Variants = {
    hidden: {
        opacity: 0,
        y: 50
    },
    visible: {
        opacity: 1,
        y: 0,
        transition,
    }
};

export const scaleIn: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.92
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition,
    }
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1
        }
    }
};

export const slowStaggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
            delayChildren: 0.15
        }
    }
};