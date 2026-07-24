import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    CheckCircle2,
    Database,
    Layers3,
    Network,
    Workflow,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import Container from "@/components/common/Container";

const technologies = [
    {
        name: "PostgreSQL",
        role: "Centralisation des données industrielles structurées.",
        icon: Database,
    },
    {
        name: "Apache Spark",
        role: "Traitement batch et transformation distribuée des données.",
        icon: Workflow,
    },
    {
        name: "Apache Kafka",
        role: "Transport des événements et ingestion des flux temps réel.",
        icon: Network,
    },
    {
        name: "Delta Lake",
        role: "Organisation du stockage selon les couches Bronze, Silver et Gold.",
        icon: Layers3,
    },
    {
        name: "Apache Airflow",
        role: "Orchestration, validation et automatisation des pipelines.",
        icon: Workflow,
    },
    {
        name: "Power BI",
        role: "Création des indicateurs et tableaux de bord décisionnels.",
        icon: Database,
    },
];

const challenges = [
    "Concevoir une architecture réunissant les traitements batch et streaming.",
    "Intégrer Spark, Kafka, PostgreSQL et Airflow dans un environnement Docker.",
    "Structurer les données selon l’architecture Medallion.",
    "Automatiser l’enchaînement et la validation des traitements.",
    "Préparer les données Gold pour l’analyse dans Power BI.",
];

const results = [
    "Plateforme Lakehouse fonctionnelle et modulaire.",
    "Pipelines batch et streaming intégrés.",
    "Transformations Bronze, Silver et Gold automatisées.",
    "Orchestration complète avec Apache Airflow.",
    "Dashboard interactif dédié au suivi industriel.",
];

export default function IndustrialLakehousePage() {
    return (
        <main className="min-h-screen bg-background pb-24">
            <section className="border-b border-border pt-32 pb-20">
                <Container>
                    <Link
                        href="/#projects"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour aux projets
                    </Link>

                    <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
                        <div>
                            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                Data Engineering Case Study
                            </p>

                            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                                Industrial Lakehouse Platform
                            </h1>

                            <p className="mt-6 text-xl leading-8 text-foreground/80">
                                Modern Batch & Streaming Data Platform for Industrial
                                Analytics
                            </p>

                            <p className="mt-6 leading-8 text-muted-foreground">
                                Conception et implémentation d’une plateforme Lakehouse
                                permettant de centraliser des données industrielles,
                                d’exécuter des traitements batch et temps réel, puis
                                d’alimenter des tableaux de bord décisionnels.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-2">
                                {[
                                    "Spark",
                                    "Kafka",
                                    "Airflow",
                                    "Delta Lake",
                                    "PostgreSQL",
                                    "Docker",
                                    "Power BI",
                                    "Azure",
                                ].map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-medium"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>

                            <a
                                href="https://github.com/Chaimae-Wd"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-9 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                            >
                                <FaGithub className="h-4 w-4" />
                                Voir sur GitHub
                            </a>
                        </div>

                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-white shadow-2xl">
                            <Image
                                src="/projects/lakehouse/architecture.png"
                                alt="Architecture de la plateforme Industrial Lakehouse"
                                fill
                                priority
                                className="object-contain p-3"
                                sizes="(max-width: 1024px) 100vw, 55vw"
                            />
                        </div>
                    </div>
                </Container>
            </section>

            <section className="py-24">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                        <div>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                Contexte
                            </p>

                            <h2 className="mt-4 text-3xl font-bold text-foreground">
                                Le défi industriel
                            </h2>
                        </div>

                        <div className="space-y-5 text-base leading-8 text-muted-foreground">
                            <p>
                                Les activités industrielles produisent quotidiennement
                                des données relatives à la production, à la maintenance,
                                aux machines, aux capteurs et aux alertes.
                            </p>

                            <p>
                                Le projet répond au besoin de centraliser ces données,
                                de garantir leur qualité et de les transformer en
                                informations exploitables pour le suivi opérationnel et
                                la prise de décision.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="border-y border-border bg-surface/30 py-24">
                <Container>
                    <div className="max-w-3xl">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                            Architecture
                        </p>

                        <h2 className="mt-4 text-3xl font-bold text-foreground">
                            Une architecture Lakehouse batch et streaming
                        </h2>

                        <p className="mt-5 leading-8 text-muted-foreground">
                            Les données issues des systèmes industriels sont chargées
                            dans PostgreSQL, puis traitées par Spark en batch et par
                            Kafka avec Spark Structured Streaming pour les flux temps
                            réel. Les transformations sont organisées selon les couches
                            Bronze, Silver et Gold.
                        </p>
                    </div>

                    <div className="relative mt-12 aspect-[3/4] max-h-[900px] overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl">
                        <Image
                            src="/projects/lakehouse/architecture.png"
                            alt="Schéma complet de l’architecture Lakehouse"
                            fill
                            className="object-contain p-5"
                            sizes="100vw"
                        />
                    </div>
                </Container>
            </section>

            <section className="py-24">
                <Container>
                    <h2 className="text-3xl font-bold text-foreground">
                        Technologies et choix d’architecture
                    </h2>

                    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {technologies.map((technology) => {
                            const Icon = technology.icon;

                            return (
                                <article
                                    key={technology.name}
                                    className="rounded-3xl border border-border bg-surface/50 p-6"
                                >
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <h3 className="mt-5 text-lg font-semibold">
                                        {technology.name}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                        {technology.role}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </Container>
            </section>

            <section className="border-y border-border bg-surface/30 py-24">
                <Container>
                    <h2 className="text-3xl font-bold text-foreground">
                        Preuves de réalisation
                    </h2>

                    <div className="mt-10 space-y-12">
                        {[
                            {
                                src: "/projects/lakehouse/airflow.png",
                                title: "Orchestration avec Apache Airflow",
                                description:
                                    "Le DAG automatise la vérification de PostgreSQL, l’ingestion Bronze, les transformations Silver et Gold, la validation et la publication des données.",
                            },
                            {
                                src: "/projects/lakehouse/dashboard.png",
                                title: "Dashboard industriel Power BI",
                                description:
                                    "Le dashboard présente la production, le taux de qualité, la consommation énergétique, les opérations de maintenance et les alertes critiques.",
                            },
                            {
                                src: "/projects/lakehouse/postgresql.png",
                                title: "Modèle de données PostgreSQL",
                                description:
                                    "La base contient les tables workshops, machines, technicians, sensors, production, maintenance et alerts.",
                            },
                        ].map((item) => (
                            <article
                                key={item.src}
                                className="overflow-hidden rounded-[2rem] border border-border bg-background"
                            >
                                <div className="relative aspect-[16/8] bg-white">
                                    <Image
                                        src={item.src}
                                        alt={item.title}
                                        fill
                                        className="object-contain"
                                        sizes="100vw"
                                    />
                                </div>

                                <div className="p-6 sm:p-8">
                                    <h3 className="text-xl font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 leading-7 text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="py-24">
                <Container>
                    <div className="grid gap-8 lg:grid-cols-2">
                        <article className="rounded-[2rem] border border-border bg-surface/50 p-7">
                            <h2 className="text-2xl font-bold">
                                Défis techniques
                            </h2>

                            <div className="mt-6 space-y-4">
                                {challenges.map((challenge) => (
                                    <div
                                        key={challenge}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />

                                        <p className="leading-7 text-muted-foreground">
                                            {challenge}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </article>

                        <article className="rounded-[2rem] border border-primary/20 bg-primary/5 p-7">
                            <h2 className="text-2xl font-bold">
                                Résultats obtenus
                            </h2>

                            <div className="mt-6 space-y-4">
                                {results.map((result) => (
                                    <div
                                        key={result}
                                        className="flex items-start gap-3"
                                    >
                                        <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />

                                        <p className="leading-7 text-foreground/80">
                                            {result}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </article>
                    </div>
                </Container>
            </section>
        </main>
    );
}