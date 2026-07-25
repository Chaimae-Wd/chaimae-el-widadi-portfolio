"use client";

import {
    motion,
    useReducedMotion,
} from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    delay?: number;
    className?: string;
};

export default function Reveal({
    children,
    delay = 0,
    className,
}: RevealProps) {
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
        <div
            className={`overflow-hidden ${className ?? ""
                }`}
        >
            <motion.div
                initial={{
                    opacity: 0,
                    y: "110%",
                }}
                whileInView={{
                    opacity: 1,
                    y: 0,
                }}
                viewport={{
                    once: true,
                    amount: 0.4,
                }}
                transition={{
                    duration: 0.7,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                {children}
            </motion.div>
        </div>
    );
}