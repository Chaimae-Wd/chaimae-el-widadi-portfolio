"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";

import { useLanguage } from "@/contexts/LanguageContext";
import {
    navigationItems,
    type NavigationKey,
} from "@/data/navigation";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
};

const navigationLabels: Record<
    NavigationKey,
    {
        fr: string;
        en: string;
    }
> = {
    home: {
        fr: "Accueil",
        en: "Home",
    },
    about: {
        fr: "À propos",
        en: "About",
    },
    expertise: {
        fr: "Expertise",
        en: "Expertise",
    },
    projects: {
        fr: "Projets",
        en: "Projects",
    },
    experience: {
        fr: "Parcours",
        en: "Journey",
    },
    certifications: {
        fr: "Certifications",
        en: "Certifications",
    },
    contact: {
        fr: "Contact",
        en: "Contact",
    },
};

export default function MobileMenu({
    isOpen,
    onClose,
}: MobileMenuProps) {
    const { locale } = useLanguage();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.button
                        type="button"
                        aria-label={
                            locale === "fr"
                                ? "Fermer le menu"
                                : "Close menu"
                        }
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm xl:hidden"
                    />

                    <motion.aside
                        initial={{
                            opacity: 0,
                            x: "100%",
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                        }}
                        exit={{
                            opacity: 0,
                            x: "100%",
                        }}
                        transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="fixed inset-y-0 right-0 z-[70] flex h-dvh w-[88%] max-w-[360px] flex-col overflow-y-auto border-l border-border bg-background px-5 py-5 shadow-2xl sm:w-[420px] sm:max-w-[420px] sm:px-6 sm:py-6 xl:hidden"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <Link
                                href="/#home"
                                onClick={onClose}
                                className="min-w-0"
                            >
                                <p className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg">
                                    Chaimae El Widadi
                                </p>

                                <p className="mt-1 truncate text-xs text-muted-foreground">
                                    Data Engineering · Cloud · AI
                                </p>
                            </Link>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label={
                                    locale === "fr"
                                        ? "Fermer le menu"
                                        : "Close menu"
                                }
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <nav className="mt-8 flex flex-col gap-1 sm:mt-10">
                            {navigationItems.map((item, index) => (
                                <motion.div
                                    key={item.key}
                                    initial={{
                                        opacity: 0,
                                        x: 18,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    transition={{
                                        delay: 0.04 + index * 0.04,
                                    }}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={onClose}
                                        className="block rounded-2xl px-4 py-3.5 text-base font-medium text-muted-foreground transition hover:bg-primary/5 hover:text-primary"
                                    >
                                        {navigationLabels[item.key][locale]}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <div className="mt-auto border-t border-border pt-6">
                            <p className="text-sm font-semibold text-foreground">
                                {locale === "fr"
                                    ? "Étudiante ingénieure MGSI"
                                    : "MGSI Engineering Student"}
                            </p>

                            <p className="mt-2 text-xs leading-6 text-muted-foreground">
                                Data Engineering · Cloud · Big Data · Business Intelligence
                            </p>

                            <a
                                href="mailto:chaimaeelwidadi@gmail.com"
                                className="mt-5 block break-all text-sm font-medium text-primary"
                            >
                                chaimaeelwidadi@gmail.com
                            </a>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}