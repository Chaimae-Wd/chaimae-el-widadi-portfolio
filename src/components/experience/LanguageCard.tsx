"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";

import type {
    Language,
    Locale,
} from "@/data/experience";

type LanguageCardProps = {
    language: Language;
    locale: Locale;
    index: number;
};

export default function LanguageCard({
    language,
    locale,
    index,
}: LanguageCardProps) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                scale: 0.96,
            }}
            whileInView={{
                opacity: 1,
                scale: 1,
            }}
            viewport={{
                once: true,
                amount: 0.3,
            }}
            transition={{
                duration: 0.45,
                delay: index * 0.08,
            }}
            className="rounded-[1.5rem] border border-border bg-background/60 p-6"
        >
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 font-mono text-sm font-bold text-primary">
                    {language.code}
                </div>

                <div>
                    <h3 className="font-semibold text-foreground">
                        {language.name[locale]}
                    </h3>

                    <p className="mt-1 text-sm text-muted-foreground">
                        {language.level[locale]}
                    </p>
                </div>

                <Languages className="ml-auto h-5 w-5 text-muted-foreground/50" />
            </div>
        </motion.article>
    );
}