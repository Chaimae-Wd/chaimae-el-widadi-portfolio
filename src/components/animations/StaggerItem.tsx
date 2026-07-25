"use client";

import {
    motion,
    useReducedMotion,
} from "framer-motion";
import type {
    HTMLMotionProps,
} from "framer-motion";
import type { ReactNode } from "react";

import {
    staggerItemVariants,
} from "@/lib/motion";

type StaggerItemProps =
    HTMLMotionProps<"div"> & {
        children: ReactNode;
    };

export default function StaggerItem({
    children,
    ...props
}: StaggerItemProps) {
    const shouldReduceMotion =
        useReducedMotion();

    if (shouldReduceMotion) {
        return (
            <motion.div {...props}>
                {children}
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={staggerItemVariants}
            {...props}
        >
            {children}
        </motion.div>
    );
}