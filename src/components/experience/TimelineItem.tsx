"use client";

import { motion } from "framer-motion";
import {
    CheckCircle2,
    CircleDashed,
    Radio,
} from "lucide-react";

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
                duration: 0.55,
                delay: index * 0.08,
            }}
            className="relative grid min-w-0 grid-cols-[44px_1fr] gap-3 pb-10 sm:grid-cols-[110px_44px_1fr] sm:gap-5 sm:pb-12"
        >
            {!isLast && (
                <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-[21px] top-11 w-px bg-gradient-to-b from-primary/60 to-border sm:left-[131px]"
                />
            )}

            <div className="col-start-2 min-w-0 pl-1 sm:col-start-1 sm:pl-0 sm:text-right">
                <p className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
                    {item.year}
                </p>

                {item.period && (
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {item.period[locale]}
                    </p>
                )}
            </div>

            <div className="relative col-start-1 row-start-1 flex justify-center sm:col-start-2">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background text-primary shadow-lg shadow-primary/10">
                    <StatusIcon className="h-5 w-5" />
                </div>
            </div>

            <div className="col-span-2 col-start-1 min-w-0 pt-3 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:pt-0">
                <div className="premium-card min-w-0 rounded-[1.5rem] border border-border bg-surface/50 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:rounded-[1.75rem] sm:p-7">
                    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
                        <div className="min-w-0">
                            <h3 className="break-words text-lg font-semibold leading-snug text-foreground sm:text-xl">
                                {item.title[locale]}
                            </h3>

                            {item.institution && (
                                <p className="mt-2 break-words text-sm font-medium leading-6 text-primary">
                                    {item.institution[locale]}
                                </p>
                            )}
                        </div>

                        {item.status && (
                            <span className="w-fit shrink-0 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                                {statusLabel[item.status][locale]}
                            </span>
                        )}
                    </div>

                    <p className="mt-4 break-words text-sm leading-7 text-muted-foreground sm:mt-5 sm:text-base">
                        {item.description[locale]}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                        {item.highlights[locale].map((highlight) => (
                            <span
                                key={highlight}
                                className="max-w-full break-words rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs leading-5 text-muted-foreground"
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