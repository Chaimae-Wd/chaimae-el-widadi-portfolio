"use client";

import type { ReactNode } from "react";

import { LanguageProvider } from "@/contexts/LanguageContext";

import ThemeProvider from "./ThemeProvider";

type AppProvidersProps = {
    children: ReactNode;
};

export default function AppProviders({ children }: AppProvidersProps) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
        >
            <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
    );
}