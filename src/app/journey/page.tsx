"use client";

import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Download,
    Mail,
    Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import CertificationCard from "@/components/experience/CertificationCard";
import EducationCard from "@/components/experience/EducationCard";
import InternshipCard from "@/components/experience/InternshipCard";
import JourneyTimeline from "@/components/experience/JourneyTimeline";
import LanguageCard from "@/components/experience/LanguageCard";
import { useLanguage } from "@/contexts/LanguageContext";
import PageTransition from "@/components/animations/PageTransition";
import {
    certifications,
    languages,
    timelineEntries,
} from "@/data/experience";

export default function JourneyPage() {
    const { locale } = useLanguage();

    return (
        <PageTransition>
            <main className="min-h-screen bg-background pb-24">
                <section className="relative overflow-hidden border-b border-border pb-24 pt-32">
                    <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-20 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[150px]"
                    />

                    <Container>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
                        >
                            <ArrowLeft className="h-4 w-4" />

                            {locale === "fr"
                                ? "Retour à l’accueil"
                                : "Back to home"}
                        </Link>

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 24,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.65,
                            }}
                            className="mx-auto mt-16 max-w-4xl text-center"
                        >
                            <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                                <Sparkles className="h-4 w-4" />

                                {locale === "fr"
                                    ? "Mon parcours"
                                    : "My journey"}
                            </div>

                            <h1 className="mt-7 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                                {locale === "fr"
                                    ? "De l’ingénierie des systèmes d’information au Data Engineering"
                                    : "From information systems engineering to Data Engineering"}
                            </h1>

                            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-muted-foreground">
                                {locale === "fr"
                                    ? "Mon parcours combine formation d’ingénieure, développement logiciel, conception de systèmes d’information, analyse de données et architectures Data modernes."
                                    : "My journey combines engineering education, software development, information systems design, data analytics and modern Data architectures."}
                            </p>

                            <div className="mt-9 flex flex-wrap justify-center gap-3">
                                <a
                                    href="/cv/Chaimae-El-Widadi-CV.pdf"
                                    download
                                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                                >
                                    <Download className="h-4 w-4" />

                                    {locale === "fr"
                                        ? "Télécharger mon CV"
                                        : "Download my resume"}
                                </a>

                                <Link
                                    href="/#contact"
                                    className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                                >
                                    <Mail className="h-4 w-4" />

                                    {locale === "fr"
                                        ? "Me contacter"
                                        : "Contact me"}
                                </Link>
                            </div>
                        </motion.div>
                    </Container>
                </section>

                <section className="py-24">
                    <Container>
                        <div className="max-w-3xl">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                {locale === "fr"
                                    ? "Chronologie"
                                    : "Timeline"}
                            </p>

                            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                                {locale === "fr"
                                    ? "Les étapes de mon évolution"
                                    : "The stages of my journey"}
                            </h2>

                            <p className="mt-5 leading-8 text-muted-foreground">
                                {locale === "fr"
                                    ? "Une progression académique et technique construite autour de la résolution de problèmes, du développement logiciel et de la valorisation des données."
                                    : "An academic and technical progression built around problem solving, software development and data value creation."}
                            </p>
                        </div>

                        <div className="mx-auto mt-14 max-w-5xl">
                            <JourneyTimeline
                                entries={timelineEntries}
                                locale={locale}
                            />
                        </div>
                    </Container>
                </section>

                <section className="border-y border-border bg-surface/30 py-24">
                    <Container>
                        <div className="grid gap-7 lg:grid-cols-2">
                            <EducationCard locale={locale} />

                            <InternshipCard locale={locale} />
                        </div>
                    </Container>
                </section>

                <section className="py-24">
                    <Container>
                        <div className="max-w-3xl">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                {locale === "fr"
                                    ? "Expérience professionnelle"
                                    : "Professional experience"}
                            </p>

                            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                                {locale === "fr"
                                    ? "Une expérience appliquée au Data Engineering industriel"
                                    : "Hands-on industrial Data Engineering experience"}
                            </h2>
                        </div>

                        <div className="mt-12">
                            <InternshipCard
                                locale={locale}
                                detailed
                            />
                        </div>
                    </Container>
                </section>

                <section className="border-y border-border bg-surface/30 py-24">
                    <Container>
                        <div className="max-w-3xl">
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                {locale === "fr"
                                    ? "Apprentissage continu"
                                    : "Continuous learning"}
                            </p>

                            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                                {locale === "fr"
                                    ? "Certifications"
                                    : "Certifications"}
                            </h2>

                            <p className="mt-5 leading-8 text-muted-foreground">
                                {locale === "fr"
                                    ? "Des formations complémentaires pour approfondir mes connaissances en données, intelligence artificielle et technologies numériques."
                                    : "Additional learning experiences to strengthen my knowledge in data, artificial intelligence and digital technologies."}
                            </p>
                        </div>

                        <div className="mt-10 grid gap-6 md:grid-cols-2">
                            {certifications.map((certification, index) => (
                                <CertificationCard
                                    key={`${certification.name}-${certification.issuer}`}
                                    certification={certification}
                                    locale={locale}
                                    index={index}
                                />
                            ))}
                        </div>
                    </Container>
                </section>

                <section className="py-24">
                    <Container>
                        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
                            <div>
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                    {locale === "fr"
                                        ? "Communication"
                                        : "Communication"}
                                </p>

                                <h2 className="mt-4 text-3xl font-bold text-foreground">
                                    {locale === "fr"
                                        ? "Langues"
                                        : "Languages"}
                                </h2>

                                <p className="mt-5 leading-8 text-muted-foreground">
                                    {locale === "fr"
                                        ? "Une capacité à évoluer dans des environnements académiques et professionnels multilingues."
                                        : "The ability to work in multilingual academic and professional environments."}
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                                {languages.map((language, index) => (
                                    <LanguageCard
                                        key={language.code}
                                        language={language}
                                        locale={locale}
                                        index={index}
                                    />
                                ))}
                            </div>
                        </div>
                    </Container>
                </section>

                <section className="border-y border-border bg-surface/30 py-24">
                    <Container>
                        <div className="overflow-hidden rounded-[1.75rem] border border-primary/20 bg-primary/5 p-6 sm:rounded-[2.25rem] sm:p-8 lg:p-12">
                            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-10">
                                <div>
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                        {locale === "fr"
                                            ? "Objectif professionnel"
                                            : "Career objective"}
                                    </p>

                                    <h2 className="mt-5 max-w-3xl text-3xl font-bold text-foreground sm:text-4xl">
                                        {locale === "fr"
                                            ? "Construire des plateformes Data fiables, modernes et utiles à la décision"
                                            : "Build reliable, modern Data platforms that support decision-making"}
                                    </h2>

                                    <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">
                                        {locale === "fr"
                                            ? "Mon objectif est d’évoluer vers un poste d’Ingénieure Data, en combinant architecture Cloud, Big Data, automatisation des pipelines et compréhension des besoins métiers."
                                            : "My goal is to grow into a Data Engineering role combining Cloud architecture, Big Data, pipeline automation and a strong understanding of business needs."}
                                    </p>
                                </div>

                                <Link
                                    href="/#contact"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:w-auto"
                                >
                                    {locale === "fr"
                                        ? "Échangeons"
                                        : "Let’s connect"}

                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </Container>
                </section>
            </main>
        </PageTransition>
    );
}