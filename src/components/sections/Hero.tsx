"use client";

import {
    ArrowDown,
    ArrowRight,
    Download,
    Sparkles,
} from "lucide-react";

import Container from "@/components/common/Container";
import BackgroundGlow from "@/components/ui/BackgroundGlow";
import DataArchitectureVisual from "@/components/ui/DataArchitectureVisual";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function Hero() {
    const { locale } = useLanguage();
    const content = translations[locale];

    const statistics =
        locale === "fr"
            ? [
                {
                    value: "6+",
                    label: "Projets techniques réalisés",
                },
                {
                    value: "15+",
                    label: "Technologies et outils",
                },
                {
                    value: "5",
                    label: "Domaines de compétences",
                },
            ]
            : [
                {
                    value: "6+",
                    label: "Technical projects completed",
                },
                {
                    value: "15+",
                    label: "Technologies and tools",
                },
                {
                    value: "5",
                    label: "Areas of expertise",
                },
            ];

    const skillGroups = [
        {
            label: "Data & BI",
            skills: [
                "Python",
                "SQL",
                "Pandas",
                "Power BI",
            ],
        },
        {
            label: "Data Engineering",
            skills: [
                "Spark",
                "Kafka",
                "Airflow",
                "PostgreSQL",
            ],
        },
        {
            label: "Cloud & DevOps",
            skills: [
                "Azure",
                "Docker",
                "Git",
                "GitHub",
            ],
        },
        {
            label:
                locale === "fr"
                    ? "Logiciel & IA"
                    : "Software & AI",
            skills:
                locale === "fr"
                    ? [
                        "Java",
                        "Machine Learning",
                        "Streamlit",
                        "Traitement d’images",
                    ]
                    : [
                        "Java",
                        "Machine Learning",
                        "Streamlit",
                        "Image Processing",
                    ],
        },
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
                        <div className="hero-enter hero-delay-0 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-2 text-sm font-medium text-success backdrop-blur-xl">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />

                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                            </span>

                            {content.hero.eyebrow}
                        </div>

                        <p className="hero-enter hero-delay-1 mt-8 text-base font-medium text-muted-foreground sm:text-lg">
                            {content.hero.greeting}
                        </p>

                        <h1 className="hero-enter hero-delay-2 mt-3 max-w-4xl text-5xl font-bold tracking-[-0.05em] text-foreground sm:text-6xl lg:text-7xl xl:text-[5rem]">
                            <span className="text-gradient">
                                {content.hero.name}
                            </span>
                        </h1>

                        <h2 className="hero-enter hero-delay-3 mt-6 max-w-3xl text-2xl font-semibold leading-[1.2] tracking-tight text-foreground sm:text-3xl lg:text-[2.4rem]">
                            {content.hero.title}
                        </h2>

                        <div className="hero-enter hero-delay-4 mt-5 flex items-start gap-3">
                            <Sparkles
                                aria-hidden="true"
                                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                            />

                            <p className="font-mono text-sm font-medium leading-7 text-primary sm:text-base">
                                {content.hero.specialties}
                            </p>
                        </div>

                        <p className="hero-enter hero-delay-5 mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                            {content.hero.description}
                        </p>

                        <div className="hero-enter hero-delay-5 mt-7 space-y-3">
                            {skillGroups.map((group) => (
                                <div
                                    key={group.label}
                                    className="flex flex-col gap-2 sm:flex-row sm:items-center"
                                >
                                    <span className="w-fit min-w-[96px] rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                                        {group.label}
                                    </span>

                                    <div className="flex flex-wrap gap-2">
                                        {group.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs font-medium text-foreground/90 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="hero-enter hero-delay-6 mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <a
                                href="#projects"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30"
                            >
                                {locale === "fr"
                                    ? "Explorer mes projets"
                                    : "Explore my projects"}

                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                />
                            </a>

                            <a
                                href="/resume/Chaimae-El-Widadi-CV.pdf"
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
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
                            >
                                {content.hero.contactButton}

                                <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                />
                            </a>
                        </div>

                        <div className="hero-enter hero-delay-7 mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-border pt-8 sm:gap-8">
                            {statistics.map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl">
                                        {stat.value}
                                    </p>


                                    <p className="mt-2 max-w-[150px] text-xs font-medium leading-5 text-muted-foreground sm:text-sm">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="hero-enter hero-delay-4">
                        <DataArchitectureVisual />
                    </div>
                </div>

                <a
                    href="#about"
                    className="hero-enter hero-delay-scroll mx-auto mt-16 flex w-fit flex-col items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground transition hover:text-primary lg:mt-12"
                >
                    <span>{content.hero.scrollLabel}</span>

                    <span className="flex h-10 w-7 items-start justify-center rounded-full border border-border bg-surface p-1.5">
                        <ArrowDown
                            aria-hidden="true"
                            className="h-4 w-4 animate-bounce"
                        />
                    </span>
                </a>
            </Container>
        </section >
    );
}