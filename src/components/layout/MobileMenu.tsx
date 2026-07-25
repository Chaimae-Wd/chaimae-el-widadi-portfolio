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
                                ? "Fermer l’arrière-plan du menu"
                                : "Close menu overlay"
                        }
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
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
                            ease: "easeOut",
                        }}
                        className="fixed right-0 top-0 z-50 flex h-screen w-[85%] max-w-sm flex-col border-l border-border bg-background p-6 shadow-2xl lg:hidden"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <Link
                                href="/#home"
                                onClick={onClose}
                                className="text-lg font-bold tracking-tight text-foreground"
                            >
                                Chaimae El Widadi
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

                        <nav
                            aria-label={
                                locale === "fr"
                                    ? "Navigation mobile"
                                    : "Mobile navigation"
                            }
                            className="mt-12 flex flex-col gap-2"
                        >
                            {navigationItems.map((item, index) => (
                                <motion.div
                                    key={item.key}
                                    initial={{
                                        opacity: 0,
                                        x: 20,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    transition={{
                                        delay: 0.05 + index * 0.05,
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
                            <p className="text-sm leading-6 text-muted-foreground">
                                {locale === "fr"
                                    ? "Étudiante ingénieure"
                                    : "Engineering Student"}
                            </p>

                            <p className="mt-1 text-sm font-medium text-foreground">
                                Data Engineering · Cloud · Big Data · AI
                            </p>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}