"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect } from "react";

import LanguageToggle from "@/components/controls/LanguageToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import {
    navigationItems,
    type NavigationKey,
} from "@/data/navigation";
import { translations } from "@/data/translations";

type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
};

export default function MobileMenu({
    isOpen,
    onClose,
}: MobileMenuProps) {
    const { locale } = useLanguage();
    const content = translations[locale];

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    const getNavigationLabel = (key: NavigationKey) => {
        return content.navigation[key];
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.button
                        type="button"
                        aria-label={content.navbar.closeMenu}
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-background/70 backdrop-blur-md lg:hidden"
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
                            type: "spring",
                            stiffness: 280,
                            damping: 30,
                        }}
                        aria-label={content.navbar.menuTitle}
                        className="fixed inset-y-0 right-0 z-50 flex w-[min(88vw,24rem)] flex-col border-l border-border bg-background/95 p-6 shadow-2xl backdrop-blur-2xl lg:hidden"
                    >
                        <div className="flex items-center justify-between border-b border-border pb-5">
                            <div>
                                <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                                    Menu
                                </p>

                                <p className="mt-1 font-semibold text-foreground">
                                    {content.navbar.menuTitle}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={onClose}
                                aria-label={content.navbar.closeMenu}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary/40 hover:bg-surface-elevated"
                            >
                                <X aria-hidden="true" className="h-5 w-5" />
                            </button>
                        </div>

                        <nav className="flex-1 overflow-y-auto py-7">
                            <ul className="space-y-2">
                                {navigationItems.map((item, index) => (
                                    <motion.li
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
                                            delay: 0.08 + index * 0.045,
                                        }}
                                    >
                                        <a
                                            href={item.href}
                                            onClick={onClose}
                                            className="group flex items-center justify-between rounded-2xl border border-transparent px-4 py-4 text-lg font-semibold text-muted-foreground transition hover:border-border hover:bg-surface hover:text-foreground"
                                        >
                                            <span className="flex items-center gap-4">
                                                <span className="font-mono text-xs text-primary">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                {getNavigationLabel(item.key)}
                                            </span>

                                            <ArrowUpRight
                                                aria-hidden="true"
                                                className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                            />
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>

                        <div className="border-t border-border pt-5">
                            <div className="mb-4 flex items-center gap-2">
                                <LanguageToggle />
                                <ThemeToggle />
                            </div>

                            <a
                                href="#contact"
                                onClick={onClose}
                                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition hover:-translate-y-0.5 hover:shadow-xl"
                            >
                                {content.navbar.contactButton}

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </a>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}