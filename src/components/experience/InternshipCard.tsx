"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Building2,
    CalendarDays,
    CheckCircle2,
    Database,
    MapPin,
} from "lucide-react";

import type { Locale } from "@/data/experience";
import { internship } from "@/data/experience";

type InternshipCardProps = {
    locale: Locale;
    detailed?: boolean;
};

export default function InternshipCard({
    locale,
    detailed = false,
}: InternshipCardProps) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 26,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.18,
            }}
            transition={{
                duration: 0.65,
            }}
            className="premium-card relative overflow-hidden rounded-[2rem] border border-primary/20 bg-primary/5 p-7 shadow-xl shadow-primary/5 sm:p-9"        >
            <div
                aria-hidden="true"
                className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                            <Building2 className="h-7 w-7" />
                        </div>

                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                {locale === "fr"
                                    ? "Expérience professionnelle"
                                    : "Professional experience"}
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                                {internship.role[locale]}
                            </h3>

                            <p className="mt-2 text-lg font-semibold text-primary">
                                {internship.company}
                            </p>
                        </div>
                    </div>

                    <span className="w-fit rounded-full border border-primary/20 bg-background/60 px-4 py-2 text-xs font-semibold text-primary">
                        {locale === "fr" ? "Stage" : "Internship"}
                    </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-4 w-4 text-primary" />
                        {internship.period[locale]}
                    </span>

                    <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        {internship.location[locale]}
                    </span>

                    <span className="inline-flex items-center gap-2">
                        <Database className="h-4 w-4 text-primary" />
                        Data Engineering
                    </span>
                </div>

                <div className="mt-8 rounded-2xl border border-primary/15 bg-background/50 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                        {locale === "fr"
                            ? "Sujet du stage"
                            : "Internship subject"}
                    </p>

                    <p className="mt-3 leading-7 text-foreground/80">
                        {internship.subject[locale]}
                    </p>
                </div>

                <p className="mt-7 leading-8 text-muted-foreground">
                    {internship.description[locale]}
                </p>

                {detailed && (
                    <div className="mt-8">
                        <h4 className="text-lg font-semibold text-foreground">
                            {locale === "fr"
                                ? "Principales réalisations"
                                : "Main achievements"}
                        </h4>

                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                            {internship.responsibilities[locale].map(
                                (responsibility) => (
                                    <div
                                        key={responsibility}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />

                                        <p className="text-sm leading-7 text-muted-foreground">
                                            {responsibility}
                                        </p>
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                )}

                <div className="mt-8 flex flex-wrap gap-2">
                    {internship.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-full border border-primary/20 bg-background/70 px-3.5 py-2 text-xs font-medium text-foreground"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <Link
                    href="/projects/industrial-lakehouse"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                    {locale === "fr"
                        ? "Découvrir le projet Lakehouse"
                        : "Explore the Lakehouse project"}

                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>
        </motion.article>
    );
}