"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CircleDashed, Radio } from "lucide-react";

import type {
    Locale,
    TimelineEntry,
} from "@/data/experience";

type TimelineItemProps = {
    item: TimelineEntry;
    locale: Locale;
    index: number;
    isLast: boolean;
};

export default function TimelineItem({
    item,
    locale,
    index,
    isLast,
}: TimelineItemProps) {
    const statusLabel = {
        completed: {
            fr: "Terminé",
            en: "Completed",
        },
        current: {
            fr: "En cours",
            en: "In progress",
        },
        future: {
            fr: "Objectif",
            en: "Goal",
        },
    };

    const StatusIcon =
        item.status === "completed"
            ? CheckCircle2
            : item.status === "current"
                ? Radio
                : CircleDashed;

    return (
        <motion.article
            initial={{
                opacity: 0,
                x: -24,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
            transition={{
                duration: 0.55,
                delay: index * 0.08,
            }}
            className="relative grid gap-5 pb-12 sm:grid-cols-[110px_1fr] sm:gap-8"
        >
            {!isLast && (
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-[19px] top-12 w-px bg-gradient-to-b from-primary/60 to-border sm:left-[129px]"
                />
            )}

            <div className="pl-14 sm:pl-0 sm:text-right">
                <p className="text-2xl font-bold text-foreground">
                    {item.year}
                </p>

                {item.period && (
                    <p className="mt-1 text-xs text-muted-foreground">
                        {item.period[locale]}
                    </p>
                )}
            </div>

            <div className="relative">
                <div className="absolute -left-14 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-lg shadow-primary/10 sm:-left-[58px]">
                    <StatusIcon className="h-5 w-5" />
                </div>

                <div className="rounded-[1.75rem] border border-border bg-surface/50 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <h3 className="text-xl font-semibold text-foreground">
                                {item.title[locale]}
                            </h3>

                            {item.institution && (
                                <p className="mt-2 text-sm font-medium text-primary">
                                    {item.institution[locale]}
                                </p>
                            )}
                        </div>

                        {item.status && (
                            <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                                {statusLabel[item.status][locale]}
                            </span>
                        )}
                    </div>

                    <p className="mt-5 leading-7 text-muted-foreground">
                        {item.description[locale]}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {item.highlights[locale].map((highlight) => (
                            <span
                                key={highlight}
                                className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-muted-foreground"
                            >
                                {highlight}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}