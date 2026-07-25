"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

type AnimatedButtonProps = {
    href: string;
    children: ReactNode;
    variant?: "primary" | "outline";
    external?: boolean;
    download?: boolean;
    className?: string;
};

export default function AnimatedButton({
    href,
    children,
    variant = "primary",
    external = false,
    download = false,
    className = "",
}: AnimatedButtonProps) {
    const classes =
        variant === "primary"
            ? "bg-primary text-primary-foreground hover:opacity-90"
            : "border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary";

    const content = (
        <motion.span
            whileHover={{
                y: -2,
            }}
            whileTap={{
                scale: 0.98,
            }}
            transition={{
                duration: 0.2,
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${classes} ${className}`}
        >
            {children}
        </motion.span>
    );

    if (external || download) {
        return (
            <a
                href={href}
                target={
                    external ? "_blank" : undefined
                }
                rel={
                    external
                        ? "noreferrer"
                        : undefined
                }
                download={download || undefined}
            >
                {content}
            </a>
        );
    }

    return (
        <Link href={href}>
            {content}
        </Link>
    );
}