"use client";

import { Languages } from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

type LanguageToggleProps = {
    className?: string;
};

export default function LanguageToggle({
    className,
}: LanguageToggleProps) {
    const { locale, setLocale } = useLanguage();

    const toggleLocale = () => {
        setLocale(locale === "fr" ? "en" : "fr");
    };

    const nextLanguage = locale === "fr" ? "anglais" : "français";

    return (
        <button
            type="button"
            onClick={toggleLocale}
            aria-label={`Langue actuelle : ${locale === "fr" ? "français" : "anglais"
                }. Passer en ${nextLanguage}.`}
            className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full",
                "border border-border bg-surface/70 px-3",
                "text-sm font-semibold tracking-wide text-foreground",
                "backdrop-blur-xl transition duration-300",
                "hover:-translate-y-0.5 hover:border-primary/40",
                "hover:bg-surface-elevated",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                "focus-visible:ring-offset-background",
                className,
            )}
        >
            <Languages aria-hidden="true" className="h-4 w-4 text-primary" />

            <span>{locale.toUpperCase()}</span>

            <span className="text-muted-foreground" aria-hidden="true">
                /
            </span>

            <span className="text-muted-foreground">
                {locale === "fr" ? "EN" : "FR"}
            </span>
        </button>
    );
}