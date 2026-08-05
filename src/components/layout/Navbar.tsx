"use client";

import {
    Menu,
    Moon,
    Sun,
} from "lucide-react";
import Link from "next/link";
import {
    useEffect,
    useState,
} from "react";
import { useTheme } from "next-themes";

import MobileMenu from "@/components/layout/MobileMenu";
import { useLanguage } from "@/contexts/LanguageContext";
import {
    navigationItems,
    type NavigationKey,
} from "@/data/navigation";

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

export default function Navbar() {
    const { locale, setLocale } = useLanguage();
    const {
        resolvedTheme,
        setTheme,
    } = useTheme();

    const [isMobileMenuOpen, setIsMobileMenuOpen] =
        useState(false);

    const [isScrolled, setIsScrolled] =
        useState(false);

    const [isMounted, setIsMounted] =
        useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 16);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener(
                "scroll",
                handleScroll,
            );
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen
            ? "hidden"
            : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    const toggleLanguage = () => {
        setLocale(locale === "fr" ? "en" : "fr");
    };

    const toggleTheme = () => {
        setTheme(
            resolvedTheme === "dark"
                ? "light"
                : "dark",
        );
    };

    const isDarkTheme =
        resolvedTheme === "dark";

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${isScrolled
                    ? "border-border bg-background/90 shadow-sm backdrop-blur-xl"
                    : "border-transparent bg-background/70 backdrop-blur-md"
                    }`}
            >
                <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:h-18 sm:px-6 lg:h-20 lg:px-8 xl:px-10">
                    <Link
                        href="/#home"
                        aria-label={
                            locale === "fr"
                                ? "Retour à l’accueil"
                                : "Go to homepage"
                        }
                        className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground transition group-hover:scale-105 sm:h-10 sm:w-10 sm:text-sm">
                            CE
                        </div>

                        <div className="hidden min-w-0 sm:block">
                            <p className="truncate text-sm font-bold tracking-tight text-foreground">
                                Chaimae El Widadi
                            </p>

                            <p className="mt-0.5 max-w-[220px] truncate text-[11px] text-muted-foreground xl:max-w-none xl:text-xs">
                                {locale === "fr"
                                    ? "Ingénierie des systèmes d’information"
                                    : "Information Systems Engineering"}
                            </p>
                        </div>
                    </Link>

                    <nav
                        aria-label={
                            locale === "fr"
                                ? "Navigation principale"
                                : "Main navigation"
                        }
                        className="hidden items-center gap-0.5 xl:flex"
                    >
                        {navigationItems.map((item) => (
                            <Link
                                key={item.key}
                                href={item.href}
                                className="whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-medium text-muted-foreground transition hover:bg-primary/5 hover:text-primary 2xl:px-3 2xl:text-sm"
                            >
                                {navigationLabels[item.key][locale]}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={
                                isDarkTheme
                                    ? locale === "fr"
                                        ? "Passer au thème clair"
                                        : "Switch to light theme"
                                    : locale === "fr"
                                        ? "Passer au thème sombre"
                                        : "Switch to dark theme"
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:h-10 sm:w-10"
                        >
                            {isMounted ? (
                                isDarkTheme ? (
                                    <Sun className="h-4.5 w-4.5" />
                                ) : (
                                    <Moon className="h-4.5 w-4.5" />
                                )
                            ) : (
                                <span className="h-4.5 w-4.5" />
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={toggleLanguage}
                            aria-label={
                                locale === "fr"
                                    ? "Passer le site en anglais"
                                    : "Switch website to French"
                            }
                            className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-border px-2.5 text-[11px] font-bold text-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:h-10 sm:min-w-10 sm:px-3 sm:text-xs"
                        >
                            {locale === "fr" ? "EN" : "FR"}
                        </button>

                        <button
                            type="button"
                            aria-label={
                                locale === "fr"
                                    ? "Ouvrir le menu"
                                    : "Open menu"
                            }
                            onClick={() =>
                                setIsMobileMenuOpen(true)
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary sm:h-10 sm:w-10 xl:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </header>

            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() =>
                    setIsMobileMenuOpen(false)
                }
            />
        </>
    );
}