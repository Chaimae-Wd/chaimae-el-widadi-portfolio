"use client";

import {
    motion,
    useReducedMotion,
} from "framer-motion";
import type {
    HTMLMotionProps,
    Variants,
} from "framer-motion";
import type { ReactNode } from "react";

import {
    fadeInLeftVariants,
    fadeInRightVariants,
    fadeInVariants,
    scaleInVariants,
} from "@/lib/motion";

type FadeDirection =
    | "up"
    | "left"
    | "right"
    | "scale";

type FadeInProps = HTMLMotionProps<"div"> & {
    children: ReactNode;
    direction?: FadeDirection;
    delay?: number;
    duration?: number;
    once?: boolean;
};

const variantMap: Record<
    FadeDirection,
    Variants
> = {
    up: fadeInVariants,
    left: fadeInLeftVariants,
    right: fadeInRightVariants,
    scale: scaleInVariants,
};

export default function FadeIn({
    children,
    direction = "up",
    delay = 0,
    duration,
    once = true,
    ...props
}: FadeInProps) {
    const shouldReduceMotion =
        useReducedMotion();

    if (shouldReduceMotion) {
        return (
            <motion.div {...props}>
                {children}
            </motion.div>
        );
    }

    const selectedVariants =
        variantMap[direction];

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once,
                amount: 0.18,
            }}
            variants={selectedVariants}
            transition={{
                delay,
                duration,
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}