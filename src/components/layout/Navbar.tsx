"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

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

    const [isMobileMenuOpen, setIsMobileMenuOpen] =
        useState(false);

    const [isScrolled, setIsScrolled] =
        useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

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

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${isScrolled
                    ? "border-border bg-background/85 shadow-sm backdrop-blur-xl"
                    : "border-transparent bg-background/60 backdrop-blur-md"
                    }`}
            >
                <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
                    <Link
                        href="/#home"
                        aria-label={
                            locale === "fr"
                                ? "Retour à l’accueil"
                                : "Go to homepage"
                        }
                        className="group flex items-center gap-3"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground transition group-hover:scale-105">
                            CE
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-sm font-bold tracking-tight text-foreground">
                                Chaimae El Widadi
                            </p>

                            <p className="mt-0.5 text-xs text-muted-foreground">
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
                        className="hidden items-center gap-1 lg:flex"
                    >
                        {navigationItems.map((item) => (
                            <Link
                                key={item.key}
                                href={item.href}
                                className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-primary/5 hover:text-primary"
                            >
                                {navigationLabels[item.key][locale]}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={toggleLanguage}
                            aria-label={
                                locale === "fr"
                                    ? "Passer le site en anglais"
                                    : "Switch website to French"
                            }
                            className="flex h-10 min-w-10 items-center justify-center rounded-xl border border-border px-3 text-xs font-bold text-foreground transition hover:border-primary/40 hover:text-primary"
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
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition hover:border-primary/40 hover:text-primary lg:hidden"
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