"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

import { cn } from "@/lib/utils";

type ThemeToggleProps = {
    className?: string;
};

export default function ThemeToggle({ className }: ThemeToggleProps) {
    const { theme, setTheme } = useTheme();

    const [mounted] = useState(() => typeof window !== "undefined");

    if (!mounted) {
        return (
            <div
                aria-hidden="true"
                className={cn(
                    "h-10 w-10 rounded-full border border-white/10 bg-white/5",
                    className,
                )}
            />
        );
    }

    const themes = [
        {
            value: "light",
            label: "Mode clair",
            icon: Sun,
        },
        {
            value: "dark",
            label: "Mode sombre",
            icon: Moon,
        },
        {
            value: "system",
            label: "Thème du système",
            icon: Laptop,
        },
    ] as const;

    const currentIndex = themes.findIndex((item) => item.value === theme);
    const currentTheme = themes[currentIndex >= 0 ? currentIndex : 1];
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    const Icon = currentTheme.icon;

    return (
        <button
            type="button"
            onClick={() => setTheme(nextTheme.value)}
            aria-label={`${currentTheme.label}. Passer à : ${nextTheme.label}`}
            title={`${currentTheme.label} — cliquer pour changer`}
            className={cn(
                "group inline-flex h-10 w-10 items-center justify-center",
                "rounded-full border border-border bg-surface/70",
                "text-muted-foreground backdrop-blur-xl",
                "transition duration-300",
                "hover:-translate-y-0.5 hover:border-primary/40",
                "hover:bg-surface-elevated hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                "focus-visible:ring-offset-background",
                className,
            )}
        >
            <Icon
                aria-hidden="true"
                className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-12"
            />
        </button>
    );
}