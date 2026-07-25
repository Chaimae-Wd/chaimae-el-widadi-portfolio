import type {
    Transition,
    Variants,
} from "framer-motion";

export const smoothTransition: Transition = {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
};

export const fastTransition: Transition = {
    duration: 0.3,
    ease: [0.22, 1, 0.36, 1],
};

export const fadeInVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 24,
    },

    visible: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};

export const fadeInLeftVariants: Variants = {
    hidden: {
        opacity: 0,
        x: -32,
    },

    visible: {
        opacity: 1,
        x: 0,
        transition: smoothTransition,
    },
};

export const fadeInRightVariants: Variants = {
    hidden: {
        opacity: 0,
        x: 32,
    },

    visible: {
        opacity: 1,
        x: 0,
        transition: smoothTransition,
    },
};

export const scaleInVariants: Variants = {
    hidden: {
        opacity: 0,
        scale: 0.96,
    },

    visible: {
        opacity: 1,
        scale: 1,
        transition: smoothTransition,
    },
};

export const staggerContainerVariants: Variants = {
    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.09,
            delayChildren: 0.08,
        },
    },
};

export const staggerItemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 22,
    },

    visible: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};

export const pageTransitionVariants: Variants = {
    initial: {
        opacity: 0,
        y: 10,
    },

    animate: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
        },
    },

    exit: {
        opacity: 0,
        y: -8,
        transition: {
            duration: 0.25,
        },
    },
};