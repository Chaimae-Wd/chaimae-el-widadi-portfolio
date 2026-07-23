"use client";

import { motion } from "framer-motion";
import {
    BookOpenCheck,
    BriefcaseBusiness,
    Building2,
    GraduationCap,
    Lightbulb,
    MapPin,
    Network,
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
            label: about.profileCard.focusLabel,
            value: about.profileCard.focusValue,
            icon: Network,
        },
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

    return (
        <section
            id="about"
            className="relative scroll-mt-24 border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-28 -z-10 h-80 w-80 rounded-full bg-secondary/10 blur-[120px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={about.eyebrow}
                    title={about.title}
                    description={about.introduction}
                />

                <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 30,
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
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="space-y-6 text-base leading-8 text-muted-foreground sm:text-lg">
                            <p>{about.description}</p>

                            <p>{about.vision}</p>
                        </div>

                        <div className="mt-9 rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                    <Target aria-hidden="true" className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                                        {about.objectiveLabel}
                                    </p>

                                    <p className="mt-3 leading-7 text-foreground">
                                        {about.objective}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.aside
                        initial={{
                            opacity: 0,
                            y: 30,
                            scale: 0.98,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.25,
                        }}
                        transition={{
                            duration: 0.7,
                            delay: 0.12,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
                    >
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
                        />

                        <div className="flex items-start justify-between gap-5 border-b border-border pb-6">
                            <div>
                                <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
                                    {about.profileCard.label}
                                </p>

                                <h3 className="mt-3 max-w-sm text-2xl font-semibold tracking-tight text-foreground">
                                    {about.profileCard.title}
                                </h3>
                            </div>

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-secondary/20 bg-secondary/10 text-secondary">
                                <Lightbulb aria-hidden="true" className="h-5 w-5" />
                            </div>
                        </div>

                        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                            {profileInformation.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="rounded-2xl border border-border bg-background/45 p-4 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-surface-elevated"
                                    >
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                                            <Icon aria-hidden="true" className="h-4 w-4" />
                                        </div>

                                        <dt className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            {item.label}
                                        </dt>

                                        <dd className="mt-1 text-sm font-semibold leading-6 text-foreground">
                                            {item.value}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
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
                                        duration: 0.55,
                                        delay: index * 0.1,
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
                        duration: 0.7,
                    }}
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