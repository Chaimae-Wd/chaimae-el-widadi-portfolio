"use client";

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import type { Locale } from "@/types";

type LanguageContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
    undefined,
);

type LanguageProviderProps = {
    children: ReactNode;
};

export function LanguageProvider({ children }: LanguageProviderProps) {
    const [locale, setLocaleState] = useState<Locale>(() => {
        if (typeof window === "undefined") {
            return "fr";
        }

        const savedLocale = window.localStorage.getItem("portfolio-locale");

        return savedLocale === "fr" || savedLocale === "en"
            ? savedLocale
            : "fr";
    });

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
        window.localStorage.setItem("portfolio-locale", newLocale);
        document.documentElement.lang = newLocale;
    }, []);

    const toggleLocale = useCallback(() => {
        setLocale(locale === "fr" ? "en" : "fr");
    }, [locale, setLocale]);

    const value = useMemo(
        () => ({
            locale,
            setLocale,
            toggleLocale,
        }),
        [locale, setLocale, toggleLocale],
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage doit être utilisé dans un LanguageProvider.",
        );
    }

    return context;
}