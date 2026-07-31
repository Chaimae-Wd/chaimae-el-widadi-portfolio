import type {
    Transition,
    Variants,
} from "framer-motion";

export const smoothTransition: Transition = {
    duration: 0.5,
    ease: [0.22, 1, 0.36, 1],
};

export const fastTransition: Transition = {
    duration: 0.25,
    ease: [0.22, 1, 0.36, 1],
};

export const fadeInVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 20,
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
        x: -24,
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
        x: 24,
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
        scale: 0.98,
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
            staggerChildren: 0.06,
            delayChildren: 0.04,
        },
    },
};

export const staggerItemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
    },

    visible: {
        opacity: 1,
        y: 0,
        transition: smoothTransition,
    },
};
