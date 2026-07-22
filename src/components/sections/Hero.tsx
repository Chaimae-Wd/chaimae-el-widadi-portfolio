"use client";

import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    Download,
    Sparkles,
} from "lucide-react";

import Container from "@/components/common/Container";
import DataArchitectureVisual from "@/components/ui/DataArchitectureVisual";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function Hero() {
    const { locale } = useLanguage();
    const content = translations[locale];

    const statistics = [
        content.hero.stats.projects,
        content.hero.stats.domains,
        content.hero.stats.featured,
    ];

    return (
        <section
            id="home"
            className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
        >
            <BackgroundGlow />

            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-20">
                    <div>
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 18,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.6,
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-2 text-sm font-medium text-success backdrop-blur-xl"
                        >
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />

                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                            </span>

                            {content.hero.eyebrow}
                        </motion.div>

                        <motion.p
                            initial={{
                                opacity: 0,
                                y: 18,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.6,
                                delay: 0.08,
                            }}
                            className="mt-8 text-base font-medium text-muted-foreground sm:text-lg"
                        >
                            {content.hero.greeting}
                        </motion.p>

                        <motion.h1
                            initial={{
                                opacity: 0,
                                y: 22,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.14,
                            }}
                            className="mt-3 max-w-4xl text-5xl font-bold tracking-[-0.05em] text-foreground sm:text-6xl lg:text-7xl xl:text-[5rem]"
                        >
                            <span className="text-gradient">
                                {content.hero.name}
                            </span>
                        </motion.h1>

                        <motion.h2
                            initial={{
                                opacity: 0,
                                y: 22,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.2,
                            }}
                            className="mt-6 max-w-3xl text-2xl font-semibold leading-[1.2] tracking-tight text-foreground sm:text-3xl lg:text-[2.4rem]"
                        >
                            {content.hero.title}
                        </motion.h2>

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.26,
                            }}
                            className="mt-5 flex items-start gap-3"
                        >
                            <Sparkles
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                            />

                            <p className="font-mono text-sm font-medium leading-7 text-primary sm:text-base">
                                {content.hero.specialties}
                            </p>
                        </motion.div>

                        <motion.p
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.32,
                            }}
                            className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
                        >
                            {content.hero.description}
                        </motion.p>

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.38,
                            }}
                            className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                        >
                            <a
                                href="#projects"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                {content.hero.projectsButton}

                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="/resume/CV-Chaimae-El-Widadi.pdf"
                                download
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-foreground backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated"
                            >
                                <Download
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                                />

                                {content.hero.resumeButton}
                            </a>

                            <a
                                href="#contact"
                                className="inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
                            >
                                {content.hero.contactButton}
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: 0.46,
                            }}
                            className="mt-12 grid max-w-2xl grid-cols-3 gap-3 border-t border-border pt-7"
                        >
                            {statistics.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                        {stat.value}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <DataArchitectureVisual />
                </div>

                <motion.a
                    href="#about"
                    initial={{
                        opacity: 0,
                    }}
                    animate={{
                        opacity: 1,
                    }}
                    transition={{
                        delay: 1,
                        duration: 0.7,
                    }}
                    className="mx-auto mt-16 flex w-fit flex-col items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition hover:text-primary lg:mt-12"
                >
                    <span>{content.hero.scrollLabel}</span>

                    <span className="flex h-10 w-7 items-start justify-center rounded-full border border-border bg-surface p-1.5">
                        <ArrowDown
                            aria-hidden="true"
                            className="h-4 w-4 animate-bounce"
                        />
                    </span>
                </motion.a>
            </Container>
        </section>
    );
}