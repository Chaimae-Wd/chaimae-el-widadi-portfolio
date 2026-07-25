"use client";

import { motion } from "framer-motion";
import {
    BookOpen,
    CalendarDays,
    GraduationCap,
    MapPin,
} from "lucide-react";

import type { Locale } from "@/data/experience";
import { education } from "@/data/experience";

type EducationCardProps = {
    locale: Locale;
};

export default function EducationCard({
    locale,
}: EducationCardProps) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 24,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.2,
            }}
            transition={{
                duration: 0.6,
            }}
            className="premium-card relative overflow-hidden rounded-[2rem] border border-border bg-surface/60 p-7 backdrop-blur-xl sm:p-9"        >
            <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <GraduationCap className="h-7 w-7" />
                </div>

                <p className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    {locale === "fr" ? "Formation" : "Education"}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                    {education.institution}
                </h3>

                <p className="mt-3 text-base font-medium text-foreground/80">
                    {education.degree[locale]}
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-primary" />
                        {education.period}
                    </span>

                    <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Khouribga, Maroc
                    </span>

                    <span className="inline-flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-primary" />
                        Cycle ingénieur
                    </span>
                </div>

                <p className="mt-7 leading-8 text-muted-foreground">
                    {education.description[locale]}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                    {education.specializations.map((specialization) => (
                        <span
                            key={specialization}
                            className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-medium text-foreground"
                        >
                            {specialization}
                        </span>
                    ))}
                </div>
            </div>
        </motion.article>
    );
}