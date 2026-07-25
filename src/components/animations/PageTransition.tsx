"use client";

import {
    motion,
    useReducedMotion,
} from "framer-motion";
import type { ReactNode } from "react";

import {
    pageTransitionVariants,
} from "@/lib/motion";

type PageTransitionProps = {
    children: ReactNode;
    className?: string;
};

export default function PageTransition({
    children,
    className,
}: PageTransitionProps) {
    const shouldReduceMotion =
        useReducedMotion();

    if (shouldReduceMotion) {
        return (
            <div className={className}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageTransitionVariants}
            className={className}
        >
            {children}
        </motion.div>
    );
}