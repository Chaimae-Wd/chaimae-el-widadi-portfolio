"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import Container from "@/components/common/Container";
import LanguageToggle from "@/components/controls/LanguageToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import {
    navigationItems,
    type NavigationKey,
} from "@/data/navigation";
import { translations } from "@/data/translations";
import { cn } from "@/lib/utils";

import MobileMenu from "./MobileMenu";

export default function Navbar() {
    const { locale } = useLanguage();

    const content = translations[locale];

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] =
        useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const closeMobileMenu = useCallback(() => {
        setIsMobileMenuOpen(false);
    }, []);

    const getNavigationLabel = (key: NavigationKey) => {
        return content.navigation[key];
    };

    return (
        <>
            <header
                className={cn(
                    "fixed inset-x-0 top-0 z-40 transition-all duration-300",
                    isScrolled
                        ? "border-b border-border bg-background/80 shadow-[0_20px_60px_-36px_var(--shadow-color)] backdrop-blur-2xl"
                        : "border-b border-transparent bg-transparent",
                )}
            >
                <Container>
                    <div
                        className={cn(
                            "flex items-center justify-between gap-4 transition-all duration-300",
                            isScrolled ? "h-16" : "h-20",
                        )}
                    >
                        <Link
                            href="/"
                            aria-label="Accueil — Chaimae El Widadi"
                            className="group flex shrink-0 items-center gap-3"
                        >
                            <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-primary/25 bg-primary/10 font-mono text-sm font-bold text-primary shadow-lg shadow-primary/10 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/50">
                                <span className="absolute inset-0 bg-gradient-to-br from-primary/15 to-secondary/15 opacity-0 transition group-hover:opacity-100" />

                                <span className="relative">CE</span>
                            </span>

                            <span className="hidden xl:block">
                                <span className="block text-sm font-semibold tracking-tight text-foreground">
                                    Chaimae El Widadi
                                </span>

                                <span className="block text-[11px] text-muted-foreground">
                                    Information Systems & Data
                                </span>
                            </span>
                        </Link>

                        <nav
                            aria-label="Navigation principale"
                            className="hidden lg:block"
                        >
                            <ul className="flex items-center gap-1">
                                {navigationItems.map((item) => (
                                    <li key={item.key}>
                                        <a
                                            href={item.href}
                                            className="relative inline-flex rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition duration-300 hover:bg-surface hover:text-foreground xl:px-4"
                                        >
                                            {getNavigationLabel(item.key)}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        <div className="flex items-center gap-2">
                            <div className="hidden items-center gap-2 md:flex">
                                <LanguageToggle />
                                <ThemeToggle />
                            </div>

                            <a
                                href="#contact"
                                className="group hidden min-h-10 items-center justify-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:shadow-lg xl:inline-flex"
                            >
                                {content.navbar.contactButton}

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </a>

                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(true)}
                                aria-label={content.navbar.openMenu}
                                aria-expanded={isMobileMenuOpen}
                                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/70 text-foreground backdrop-blur-xl transition hover:border-primary/40 hover:bg-surface-elevated lg:hidden"
                            >
                                <Menu aria-hidden="true" className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </Container>

                <div
                    aria-hidden="true"
                    className={cn(
                        "gradient-line h-px transition-opacity duration-300",
                        isScrolled ? "opacity-40" : "opacity-0",
                    )}
                />
            </header>

            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={closeMobileMenu}
            />
        </>
    );
}