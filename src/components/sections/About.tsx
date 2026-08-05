"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    BookOpenCheck,
    BriefcaseBusiness,
    Building2,
    Cloud,
    Code2,
    GraduationCap,
    Languages,
    MapPin,
    Rocket,
    Target,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function About() {
    const { locale } = useLanguage();
    const content = translations[locale];
    const about = content.sections.about;

    const profileInformation = [
        {
            label: about.profileCard.educationLabel,
            value: about.profileCard.educationValue,
            icon: GraduationCap,
        },
        {
            label: about.profileCard.schoolLabel,
            value: about.profileCard.schoolValue,
            icon: Building2,
        },
        {
            label: about.profileCard.locationLabel,
            value: about.profileCard.locationValue,
            icon: MapPin,
        },
        {
            label: locale === "fr" ? "Langues" : "Languages",
            value:
                locale === "fr"
                    ? "Français • Anglais"
                    : "French • English",
            icon: Languages,
        },
    ];

    const technologies = [
        "Python",
        "SQL",
        "Pandas",
        "PostgreSQL",
        "Spark",
        "Kafka",
        "Airflow",
        "Azure",
        "Docker",
        "Power BI",
        "Java",
        "Git",
    ];

    const values = [
        {
            title: about.values.learning.title,
            description: about.values.learning.description,
            icon: BookOpenCheck,
            number: "01",
        },
        {
            title: about.values.engineering.title,
            description: about.values.engineering.description,
            icon: Rocket,
            number: "02",
        },
        {
            title: about.values.business.title,
            description: about.values.business.description,
            icon: BriefcaseBusiness,
            number: "03",
        },
    ];

    const quickProfile = [
        {
            label: "MGSI",
            description:
                locale === "fr"
                    ? "Cycle ingénieur"
                    : "Engineering program",
            icon: GraduationCap,
        },
        {
            label: "Data Engineering",
            description:
                locale === "fr"
                    ? "Orientation"
                    : "Specialization",
            icon: Cloud,
        },
        {
            label: locale === "fr" ? "Khouribga, Maroc" : "Khouribga, Morocco",
            description:
                locale === "fr"
                    ? "Localisation"
                    : "Location",
            icon: MapPin,
        },
        {
            label:
                locale === "fr"
                    ? "Opportunités"
                    : "Opportunities",
            description:
                locale === "fr"
                    ? "Stages & collaborations"
                    : "Internships & collaborations",
            icon: Target,
        },
    ];

    return (
        <section
            id="about"
            className="relative scroll-mt-24 overflow-hidden border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-24 -z-10 h-96 w-96 rounded-full bg-secondary/10 blur-[130px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 bottom-24 -z-10 h-96 w-96 rounded-full bg-primary/5 blur-[140px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={about.eyebrow}
                    title={about.title}
                    description={about.introduction}
                />

                <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 xl:gap-14">
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="min-w-0"
                    >
                        <div className="space-y-6 text-base leading-8 text-muted-foreground sm:text-lg">
                            <p>{about.description}</p>
                            <p>{about.vision}</p>
                        </div>

                        <div className="mt-9 rounded-[1.75rem] border border-primary/20 bg-primary/5 p-5 sm:p-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                    <Target aria-hidden="true" className="h-5 w-5" />
                                </div>

                                <div className="min-w-0">
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                                        {about.objectiveLabel}
                                    </p>

                                    <p className="mt-3 text-sm leading-7 text-foreground/90 sm:text-base">
                                        {about.objective}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                            {quickProfile.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <article
                                        key={item.label}
                                        className="group rounded-2xl border border-border bg-surface/45 p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface-elevated"
                                    >
                                        <Icon
                                            aria-hidden="true"
                                            className="h-5 w-5 text-primary transition group-hover:scale-110"
                                        />

                                        <p className="mt-3 text-sm font-semibold text-foreground">
                                            {item.label}
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </motion.div>

                    <motion.aside
                        initial={{ opacity: 0, y: 30, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.7,
                            delay: 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="glass-card relative self-start overflow-hidden rounded-[2rem] border border-primary/20 p-4 shadow-[0_25px_80px_rgba(59,130,246,0.10)] sm:p-6"
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                        />

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"
                        />

                        <div className="relative grid items-start gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                            <div className="min-w-0">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-primary/30 bg-surface shadow-2xl shadow-primary/10">
                                    <Image
                                        src="/images/profile/chaimae-profile.jpeg"
                                        alt={
                                            locale === "fr"
                                                ? "Portrait professionnel de Chaimae El Widadi"
                                                : "Professional portrait of Chaimae El Widadi"
                                        }
                                        fill
                                        className="object-cover object-center"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 28vw"
                                    />

                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
                                </div>

                                <div className="mt-4">
                                    <p className="text-2xl font-bold tracking-tight text-foreground">
                                        Chaimae El Widadi
                                    </p>

                                    <p className="mt-1 font-medium text-primary">
                                        {locale === "fr"
                                            ? "Étudiante ingénieure MGSI"
                                            : "MGSI Engineering Student"}
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                        {locale === "fr"
                                            ? "Future Data Engineer • Systèmes d’information"
                                            : "Future Data Engineer • Information Systems"}
                                    </p>
                                </div>
                            </div>

                            <div className="min-w-0">
                                <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
                                    <div className="min-w-0">
                                        <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                                            {about.profileCard.label}
                                        </p>

                                        <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                                            {locale === "fr"
                                                ? "Future ingénieure Data & Systèmes d’information"
                                                : "Future Data & Information Systems Engineer"}
                                        </h3>
                                    </div>

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-secondary/20 bg-secondary/10 text-secondary">
                                        <Code2 aria-hidden="true" className="h-5 w-5" />
                                    </div>
                                </div>

                                <dl className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                                    {profileInformation.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={`${item.label}-${item.value}`}
                                                className="rounded-2xl border border-border bg-background/45 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-surface-elevated"
                                            >
                                                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                                                    <Icon aria-hidden="true" className="h-4 w-4" />
                                                </div>

                                                <dt className="mt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                                                    {item.label}
                                                </dt>

                                                <dd className="mt-1 text-sm font-semibold leading-5 text-foreground">
                                                    {item.value}
                                                </dd>
                                            </div>
                                        );
                                    })}
                                </dl>
                            </div>
                        </div>

                        <div className="relative mt-5 border-t border-border pt-5">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                {locale === "fr"
                                    ? "Technologies principales"
                                    : "Core technologies"}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.aside>
                </div>

                <div className="mt-24">
                    <div className="flex items-center gap-4">
                        <span className="h-px flex-1 bg-border" />

                        <h3 className="text-center text-xl font-semibold text-foreground sm:text-2xl">
                            {about.valuesTitle}
                        </h3>

                        <span className="h-px flex-1 bg-border" />
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <motion.article
                                    key={value.title}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.25 }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.08,
                                    }}
                                    className="group rounded-3xl border border-border bg-surface/55 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-primary/35 hover:bg-surface-elevated hover:shadow-xl"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary transition group-hover:scale-105">
                                            <Icon aria-hidden="true" className="h-5 w-5" />
                                        </div>

                                        <span className="font-mono text-xs text-muted-foreground">
                                            {value.number}
                                        </span>
                                    </div>

                                    <h4 className="mt-6 text-lg font-semibold text-foreground">
                                        {value.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                        {value.description}
                                    </p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65 }}
                    className="mt-20 rounded-[2rem] border border-border bg-background/45 p-6 sm:p-8"
                >
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                {about.interestsTitle}
                            </p>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                                {locale === "fr"
                                    ? "Des domaines complémentaires qui construisent mon positionnement d’ingénieure."
                                    : "Complementary areas that shape my engineering profile."}
                            </p>
                        </div>

                        <div className="flex max-w-3xl flex-wrap gap-2.5">
                            {about.interests.map((interest) => (
                                <span
                                    key={interest}
                                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                                >
                                    {interest}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
}
