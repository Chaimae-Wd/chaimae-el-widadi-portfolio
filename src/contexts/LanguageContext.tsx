"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";

type Locale = "fr" | "en";

type LanguageContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
    undefined,
);

export function LanguageProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [locale, setLocaleState] = useState<Locale>(() => {
        if (typeof window === "undefined") {
            return "fr";
        }

        const savedLocale = window.localStorage.getItem("portfolio-locale");

        return savedLocale === "fr" || savedLocale === "en"
            ? savedLocale
            : "fr";
    });

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    const setLocale = (newLocale: Locale) => {
        setLocaleState(newLocale);
        window.localStorage.setItem("portfolio-locale", newLocale);
    };

    return (
        <LanguageContext.Provider value={{ locale, setLocale }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage doit être utilisé dans LanguageProvider",
        );
    }

    return context;
}