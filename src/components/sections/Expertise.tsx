"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Boxes,
    Braces,
    CloudCog,
    Code2,
    Database,
    GitBranch,
    Layers3,
    Network,
    RadioTower,
    Server,
    Sparkles,
    Waypoints,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";
import { useLanguage } from "@/contexts/LanguageContext";
import {
    technologyGroups,
    type SkillLevel,
} from "@/data/skills";
import { translations } from "@/data/translations";

const categoryIcons = [
    Database,
    Network,
    CloudCog,
    BarChart3,
    Code2,
];

const technologyGroupIcons = {
    languages: Braces,
    data: Boxes,
    cloud: CloudCog,
    databases: Server,
    analytics: BarChart3,
    engineering: GitBranch,
} as const;

export default function Expertise() {
    const { locale } = useLanguage();
    const content = translations[locale];
    const expertise = content.sections.expertise;

    const categories = [
        expertise.categories.dataEngineering,
        expertise.categories.informationSystems,
        expertise.categories.cloudBigData,
        expertise.categories.analyticsAI,
        expertise.categories.development,
    ];

    const workflow = [
        {
            ...expertise.workflow.collect,
            icon: RadioTower,
            number: "01",
        },
        {
            ...expertise.workflow.process,
            icon: Waypoints,
            number: "02",
        },
        {
            ...expertise.workflow.store,
            icon: Layers3,
            number: "03",
        },
        {
            ...expertise.workflow.analyze,
            icon: BarChart3,
            number: "04",
        },
    ];

    const getLevelLabel = (level: SkillLevel) => {
        return expertise.levels[level];
    };

    return (
        <section
            id="expertise"
            className="relative scroll-mt-24 border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[-10rem] top-40 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[130px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={expertise.eyebrow}
                    title={expertise.title}
                    description={expertise.introduction}
                />

                <div className="mt-14 grid gap-5 lg:grid-cols-2">
                    {categories.map((category, index) => {
                        const Icon = categoryIcons[index];

                        return (
                            <motion.article
                                key={category.title}
                                initial={{
                                    opacity: 0,
                                    y: 25,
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
                                    delay: index * 0.07,
                                }}
                                className={[
                                    "group rounded-[2rem] border border-border",
                                    "bg-surface/55 p-6 backdrop-blur-xl",
                                    "transition duration-300 hover:-translate-y-1",
                                    "hover:border-primary/35 hover:bg-surface-elevated",
                                    "hover:shadow-xl",
                                    index === 0 ? "lg:col-span-2" : "",
                                ].join(" ")}
                            >
                                <div
                                    className={
                                        index === 0
                                            ? "grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
                                            : ""
                                    }
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-5">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                                <Icon
                                                    aria-hidden="true"
                                                    className="h-6 w-6"
                                                />
                                            </div>

                                            <span className="font-mono text-xs text-muted-foreground">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>

                                        <h3 className="mt-6 text-xl font-semibold text-foreground sm:text-2xl">
                                            {category.title}
                                        </h3>

                                        <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                                            {category.description}
                                        </p>
                                    </div>

                                    <div className="mt-6 flex flex-wrap content-start gap-2.5 lg:mt-0">
                                        {category.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full border border-border bg-background/50 px-4 py-2 text-sm font-medium text-foreground transition duration-300 hover:border-primary/35 hover:text-primary"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                <div className="mt-24">
                    <div className="grid items-end gap-6 lg:grid-cols-[0.75fr_1.25fr]">
                        <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                {expertise.stackLabel}
                            </p>

                            <h3 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                {expertise.stackTitle}
                            </h3>
                        </div>

                        <div className="flex flex-wrap gap-4 lg:justify-end">
                            {(
                                [
                                    "practice",
                                    "learning",
                                    "foundation",
                                ] as SkillLevel[]
                            ).map((level) => (
                                <div
                                    key={level}
                                    className="flex items-center gap-2 text-xs text-muted-foreground"
                                >
                                    <span
                                        className={[
                                            "h-2.5 w-2.5 rounded-full",
                                            level === "practice" ? "bg-success" : "",
                                            level === "learning" ? "bg-primary" : "",
                                            level === "foundation" ? "bg-secondary" : "",
                                        ].join(" ")}
                                    />

                                    {getLevelLabel(level)}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {technologyGroups.map((group, index) => {
                            const Icon = technologyGroupIcons[group.key];
                            const title = expertise.technologyGroups[group.key];

                            return (
                                <motion.article
                                    key={group.key}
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
                                        amount: 0.25,
                                    }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.06,
                                    }}
                                    className="glass-card rounded-[1.75rem] p-5 sm:p-6"
                                >
                                    <div className="flex items-center gap-4 border-b border-border pb-5">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                                            <Icon
                                                aria-hidden="true"
                                                className="h-5 w-5"
                                            />
                                        </div>

                                        <div>
                                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                                                Stack
                                            </p>

                                            <h4 className="mt-1 font-semibold text-foreground">
                                                {title}
                                            </h4>
                                        </div>
                                    </div>

                                    <div className="mt-5 space-y-2.5">
                                        {group.technologies.map((technology) => (
                                            <SkillBadge
                                                key={`${group.key}-${technology.name}`}
                                                name={technology.name}
                                                level={technology.level}
                                                levelLabel={getLevelLabel(
                                                    technology.level,
                                                )}
                                            />
                                        ))}
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-24">
                    <div className="flex items-center gap-4">
                        <span className="h-px flex-1 bg-border" />

                        <h3 className="text-center text-xl font-semibold text-foreground sm:text-2xl">
                            {expertise.workflowTitle}
                        </h3>

                        <span className="h-px flex-1 bg-border" />
                    </div>

                    <div className="relative mt-10">
                        <div
                            aria-hidden="true"
                            className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-primary via-secondary to-primary lg:block"
                        />

                        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            {workflow.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <motion.article
                                        key={step.title}
                                        initial={{
                                            opacity: 0,
                                            y: 22,
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        viewport={{
                                            once: true,
                                            amount: 0.3,
                                        }}
                                        transition={{
                                            duration: 0.55,
                                            delay: index * 0.1,
                                        }}
                                        className="relative rounded-3xl border border-border bg-background/70 p-6 backdrop-blur-xl"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                                                <Icon
                                                    aria-hidden="true"
                                                    className="h-5 w-5"
                                                />
                                            </div>

                                            <span className="font-mono text-xs text-muted-foreground">
                                                {step.number}
                                            </span>
                                        </div>

                                        <h4 className="mt-6 text-lg font-semibold text-foreground">
                                            {step.title}
                                        </h4>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                            {step.description}
                                        </p>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <motion.div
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
                        amount: 0.3,
                    }}
                    transition={{
                        duration: 0.65,
                    }}
                    className="mt-20 rounded-[2rem] border border-primary/20 bg-primary/5 p-6 sm:p-8"
                >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                            <Sparkles
                                aria-hidden="true"
                                className="h-5 w-5"
                            />
                        </div>

                        <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                {expertise.learningLabel}
                            </p>

                            <p className="mt-3 max-w-4xl leading-8 text-foreground">
                                {expertise.learningText}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}