"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Cloud,
    Database,
    Layers3,
    RadioTower,
} from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

const pipelineIcons = [
    Database,
    RadioTower,
    Cloud,
    Layers3,
    BarChart3,
];

export default function DataArchitectureVisual() {
    const { locale } = useLanguage();
    const content = translations[locale];

    const pipeline = [
        content.hero.pipeline.sources,
        content.hero.pipeline.ingestion,
        content.hero.pipeline.processing,
        content.hero.pipeline.storage,
        content.hero.pipeline.analytics,
    ];

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 30,
                scale: 0.97,
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1,
            }}
            transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
        >
            <div className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl" />

            <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                />

                <div className="mb-7 flex items-start justify-between gap-5 border-b border-border pb-6">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">
                            {content.hero.profileLabel}
                        </p>

                        <h2 className="mt-3 text-xl font-semibold text-foreground">
                            {content.hero.architectureTitle}
                        </h2>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                            {content.hero.architectureDescription}
                        </p>
                    </div>

                    <div
                        aria-hidden="true"
                        className="flex shrink-0 items-center gap-1.5 pt-1"
                    >
                        <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                        <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                        <span className="h-2.5 w-2.5 rounded-full bg-success" />
                    </div>
                </div>

                <div className="relative">
                    <div
                        aria-hidden="true"
                        className="absolute bottom-6 left-6 top-6 w-px bg-gradient-to-b from-primary via-secondary to-primary md:bottom-auto md:left-6 md:right-6 md:top-6 md:h-px md:w-auto"
                    />

                    <div className="relative grid gap-3 md:grid-cols-5">
                        {pipeline.map((label, index) => {
                            const Icon = pipelineIcons[index];

                            return (
                                <motion.div
                                    key={label}
                                    initial={{
                                        opacity: 0,
                                        x: -18,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.55 + index * 0.1,
                                    }}
                                    className="group relative flex items-center gap-4 rounded-2xl border border-border bg-background/55 p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated md:flex-col md:items-start"
                                >
                                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                                        <Icon aria-hidden="true" className="h-5 w-5" />

                                        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-success" />
                                    </div>

                                    <div>
                                        <p className="font-mono text-[10px] text-muted-foreground">
                                            {String(index + 1).padStart(2, "0")}
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-foreground">
                                            {label}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-border pt-6">
                    <div className="rounded-xl border border-border bg-background/40 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Batch
                        </p>

                        <p className="mt-1 text-sm font-semibold text-foreground">
                            Spark
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-background/40 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Streaming
                        </p>

                        <p className="mt-1 text-sm font-semibold text-foreground">
                            Kafka
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-background/40 p-3">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            Cloud
                        </p>

                        <p className="mt-1 text-sm font-semibold text-foreground">
                            Azure
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}