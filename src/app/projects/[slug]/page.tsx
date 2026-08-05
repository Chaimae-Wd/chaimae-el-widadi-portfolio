import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    ExternalLink,
    Building2,
    ClipboardCheck,
    FileText,
    GraduationCap,
    LayoutDashboard,
    Layers3,
    Search,
    Users,
    UsersRound,
    Leaf,
    MapPinned,
    Recycle,
    Smartphone,
    Gauge,
    SearchCheck,
    ShieldCheck,
    Trophy,
    Globe2,
    Palette,
    PanelsTopLeft,
    BarChart3,
    BellRing,
    Database,
    Factory,
    GaugeCircle,
    SlidersHorizontal,
    Wrench,
    Zap,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import PageTransition from "@/components/animations/PageTransition";
import Container from "@/components/common/Container";
import { siteConfig } from "@/config/site";
import {
    getProjectBySlug,
    projectCategoryLabels,
    projects,
} from "@/data/projects";

type ProjectPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        return {
            title: "Projet introuvable",
            description:
                "Le projet demandé n’existe pas ou n’est plus disponible.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    const projectUrl = `${siteConfig.url}/projects/${project.slug}`;

    const projectImageUrl = new URL(
        project.cover,
        siteConfig.url,
    ).toString();

    const title = project.title.fr;
    const description = project.description.fr;

    const keywords = Array.from(
        new Set([
            siteConfig.name,
            project.title.fr,
            project.title.en,
            projectCategoryLabels[project.category].fr,
            projectCategoryLabels[project.category].en,
            ...project.technologies,
            ...project.skills,
            "portfolio Data Engineering",
            "projet ingénierie",
            "Cloud",
            "Big Data",
            "intelligence artificielle",
        ]),
    );

    return {
        title,

        description,

        keywords,

        alternates: {
            canonical: `/projects/${project.slug}`,
        },

        openGraph: {
            type: "article",
            locale: "fr_FR",
            alternateLocale: ["en_US"],
            url: projectUrl,
            title: `${project.title.fr} | ${siteConfig.name}`,
            description,
            siteName: `${siteConfig.name} Portfolio`,
            images: [
                {
                    url: projectImageUrl,
                    alt: project.title.fr,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: `${project.title.fr} | ${siteConfig.name}`,
            description,
            images: [projectImageUrl],
        },

        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
                "max-video-preview": -1,
            },
        },
    };
}

export default async function ProjectPage({
    params,
}: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) {
        notFound();
    }

    const currentIndex = projects.findIndex(
        (item) => item.slug === project.slug,
    );

    const nextProject =
        projects[(currentIndex + 1) % projects.length];

    const isLakehouse =
        project.slug === "industrial-lakehouse";

    const isStageFlow = project.slug === "stageflow";

    const isRecyclean = project.slug === "recyclean-maroc";

    const isIndustrialDashboard =
        project.slug === "industrial-dashboard";

    const projectUrl = `${siteConfig.url}/projects/${project.slug}`;

    const projectImageUrl = new URL(
        project.cover,
        siteConfig.url,
    ).toString();

    const projectJsonLd = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title.fr,
        alternateName: project.title.en,
        headline: project.title.fr,
        description: project.description.fr,
        url: projectUrl,
        image: projectImageUrl,
        inLanguage: ["fr-FR", "en-US"],
        author: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
        },
        creator: {
            "@type": "Person",
            name: siteConfig.name,
            url: siteConfig.url,
        },
        keywords: project.technologies.join(", "),
        about: project.skills,
        genre: projectCategoryLabels[project.category].fr,
        isPartOf: {
            "@type": "WebSite",
            name: `${siteConfig.name} Portfolio`,
            url: siteConfig.url,
        },
        ...(project.github?.startsWith("http")
            ? {
                codeRepository: project.github,
            }
            : {}),
    };

    return (
        <PageTransition>
            <JsonLd data={projectJsonLd} />

            <main className="min-h-screen bg-background pb-24">
                <section className="border-b border-border pb-20 pt-32">
                    <Container>
                        <Link
                            href="/#projects"
                            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
                        >
                            <ArrowLeft className="h-4 w-4" />

                            Retour aux projets
                        </Link>

                        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
                            <div>
                                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                    {
                                        projectCategoryLabels[
                                            project.category
                                        ].fr
                                    }
                                </p>

                                <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                                    {project.title.fr}
                                </h1>

                                <p className="mt-6 text-xl leading-8 text-foreground/80">
                                    {project.subtitle.fr}
                                </p>

                                <p className="mt-6 leading-8 text-muted-foreground">
                                    {project.description.fr}
                                </p>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {project.technologies.map(
                                        (technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-medium text-foreground"
                                            >
                                                {technology}
                                            </span>
                                        ),
                                    )}
                                </div>

                                <div className="mt-9 flex flex-wrap gap-3">
                                    {project.github?.startsWith("http") && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                                        >
                                            <FaGithub className="h-4 w-4" />

                                            GitHub
                                        </a>
                                    )}

                                    {project.demo?.startsWith("http") && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                                        >
                                            <ExternalLink className="h-4 w-4" />

                                            Démo
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl">
                                <Image
                                    src={project.cover}
                                    alt={project.title.fr}
                                    fill
                                    priority
                                    className={
                                        isRecyclean ||
                                            isStageFlow ||
                                            isLakehouse ||
                                            isIndustrialDashboard
                                            ? "object-contain bg-[#030712]"
                                            : "object-cover"
                                    }
                                    sizes="(max-width: 1024px) 100vw, 55vw"
                                />
                            </div>
                        </div>
                    </Container>
                </section>

                <section className="py-24">
                    <Container>
                        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
                            <div>
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                    Vue d’ensemble
                                </p>

                                <h2 className="mt-4 text-3xl font-bold text-foreground">
                                    Contexte et objectif
                                </h2>
                            </div>

                            <div className="space-y-5 leading-8 text-muted-foreground">
                                <p>{project.description.fr}</p>

                                <p>
                                    Ce projet a été conçu pour appliquer une
                                    démarche complète d’ingénierie : analyse du
                                    besoin, conception de la solution,
                                    développement, validation et documentation.
                                </p>
                            </div>
                        </div>
                    </Container>
                </section>

                {isLakehouse && (
                    <>
                        <section className="border-y border-border bg-surface/30 py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                        Architecture
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Architecture Lakehouse batch et streaming
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Les données industrielles sont
                                        centralisées dans PostgreSQL, puis
                                        ingérées par des pipelines batch et
                                        streaming. Elles traversent ensuite les
                                        couches Bronze, Silver et Gold avant leur
                                        exploitation analytique dans Power BI.
                                    </p>
                                </div>

                                <div className="relative mt-12 aspect-[3/4] max-h-[950px] overflow-hidden rounded-[2rem] border border-border bg-white shadow-xl">
                                    <Image
                                        src="/projects/lakehouse/architecture.png"
                                        alt="Architecture complète de la plateforme Lakehouse"
                                        fill
                                        className="object-contain p-5"
                                        sizes="100vw"
                                    />
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                    Preuves de réalisation
                                </p>

                                <h2 className="mt-4 text-3xl font-bold text-foreground">
                                    Pipeline, données et visualisation
                                </h2>

                                <div className="mt-10 space-y-12">
                                    {[
                                        {
                                            src: "/projects/lakehouse/airflow.png",
                                            title:
                                                "Orchestration avec Apache Airflow",
                                            description:
                                                "Le DAG orchestre la vérification de PostgreSQL, l’ingestion Bronze, les transformations Silver et Gold, la validation et la publication des données.",
                                        },
                                        {
                                            src: "/projects/lakehouse/dashboard.png",
                                            title:
                                                "Dashboard industriel Power BI",
                                            description:
                                                "Le tableau de bord permet de suivre la production, la qualité, la consommation énergétique, la maintenance et les alertes.",
                                        },
                                        {
                                            src: "/projects/lakehouse/postgresql.png",
                                            title:
                                                "Base de données industrielle PostgreSQL",
                                            description:
                                                "Le modèle contient les ateliers, les machines, les techniciens, les capteurs, la production, la maintenance et les alertes.",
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
                                                <h3 className="text-xl font-semibold text-foreground">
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
                    </>
                )}



                {isStageFlow && (
                    <>
                        <section className="border-y border-border bg-surface/30 py-24">
                            <Container>
                                <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                            Problématique
                                        </p>

                                        <h2 className="mt-4 text-3xl font-bold text-foreground">
                                            Centraliser et fiabiliser le suivi des stages
                                        </h2>
                                    </div>

                                    <div className="space-y-5 leading-8 text-muted-foreground">
                                        <p>
                                            Les informations relatives aux étudiants, aux entreprises,
                                            aux offres, aux affectations et aux évaluations peuvent être
                                            dispersées entre plusieurs fichiers et traitements manuels.
                                        </p>

                                        <p>
                                            StageFlow rassemble l’ensemble de ce cycle dans une application
                                            desktop unique, structurée et facile à utiliser, tout en réduisant
                                            les saisies répétitives et les risques d’erreur.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            value: "7",
                                            label: "Modules fonctionnels",
                                        },
                                        {
                                            value: "MVC",
                                            label: "Architecture logicielle",
                                        },
                                        {
                                            value: "MySQL",
                                            label: "Base de données",
                                        },
                                        {
                                            value: "PDF",
                                            label: "Documents automatisés",
                                        },
                                    ].map((item) => (
                                        <article
                                            key={item.label}
                                            className="rounded-2xl border border-border bg-background p-5"
                                        >
                                            <p className="text-3xl font-bold text-primary">
                                                {item.value}
                                            </p>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {item.label}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                        Fonctionnalités
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Une gestion complète du cycle des stages
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Chaque module répond à une étape précise du processus administratif,
                                        depuis l’enregistrement d’un étudiant jusqu’à l’évaluation finale et
                                        la génération des documents associés.
                                    </p>
                                </div>

                                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            title: "Étudiants",
                                            description:
                                                "Création, modification, recherche et suivi des profils étudiants.",
                                            icon: GraduationCap,
                                        },
                                        {
                                            title: "Entreprises",
                                            description:
                                                "Centralisation des entreprises partenaires et de leurs coordonnées.",
                                            icon: Building2,
                                        },
                                        {
                                            title: "Offres de stage",
                                            description:
                                                "Gestion des offres, sujets, périodes et informations associées.",
                                            icon: FileText,
                                        },
                                        {
                                            title: "Affectations",
                                            description:
                                                "Association des étudiants aux offres et suivi du statut du stage.",
                                            icon: Users,
                                        },
                                        {
                                            title: "Évaluations",
                                            description:
                                                "Saisie et suivi des évaluations liées aux stages réalisés.",
                                            icon: ClipboardCheck,
                                        },
                                        {
                                            title: "Recherche",
                                            description:
                                                "Filtres et recherche rapide dans les principaux modules.",
                                            icon: Search,
                                        },
                                        {
                                            title: "Tableau de bord",
                                            description:
                                                "Vue synthétique des indicateurs et des activités principales.",
                                            icon: LayoutDashboard,
                                        },
                                        {
                                            title: "Export PDF",
                                            description:
                                                "Génération automatisée de fiches et documents administratifs.",
                                            icon: FileText,
                                        },
                                    ].map((feature) => {
                                        const Icon = feature.icon;

                                        return (
                                            <article
                                                key={feature.title}
                                                className="group rounded-[1.75rem] border border-border bg-surface/45 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated"
                                            >
                                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                                    <Icon className="h-5 w-5" />
                                                </div>

                                                <h3 className="mt-5 text-lg font-semibold text-foreground">
                                                    {feature.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                    {feature.description}
                                                </p>
                                            </article>
                                        );
                                    })}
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
                                        Une architecture MVC avec couche DAO
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        L’application sépare l’interface, la logique métier et l’accès aux
                                        données afin de faciliter la maintenance, les évolutions et les tests.
                                    </p>
                                </div>

                                <div className="relative mt-12 grid gap-4 lg:grid-cols-5">
                                    <div className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px bg-gradient-to-r from-primary/20 via-primary to-primary/20 lg:block" />

                                    {[
                                        {
                                            number: "01",
                                            title: "Utilisateur",
                                            description: "Interaction avec les écrans de gestion.",
                                        },
                                        {
                                            number: "02",
                                            title: "JavaFX / FXML",
                                            description: "Interface graphique et composants visuels.",
                                        },
                                        {
                                            number: "03",
                                            title: "Contrôleurs MVC",
                                            description: "Gestion des actions et de la logique de présentation.",
                                        },
                                        {
                                            number: "04",
                                            title: "DAO / JDBC",
                                            description: "Accès structuré aux données relationnelles.",
                                        },
                                        {
                                            number: "05",
                                            title: "MySQL",
                                            description: "Stockage persistant des données métier.",
                                        },
                                    ].map((layer) => (
                                        <article
                                            key={layer.number}
                                            className="relative rounded-[1.75rem] border border-border bg-background p-6"
                                        >
                                            <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-background font-mono text-xs text-primary">
                                                {layer.number}
                                            </div>

                                            <h3 className="mt-5 font-semibold text-foreground">
                                                {layer.title}
                                            </h3>

                                            <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                {layer.description}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                        Galerie
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Aperçu des principaux modules
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Les captures ci-dessous montrent les interfaces réellement réalisées
                                        dans l’application StageFlow.
                                    </p>
                                </div>

                                <div className="mt-12 grid gap-6 lg:grid-cols-2">
                                    {[
                                        {
                                            src: "/projects/stageflow/dashboard.jpeg",
                                            title: "Tableau de bord",
                                            description:
                                                "Vue synthétique des étudiants, entreprises, offres et stages actifs.",
                                        },
                                        {
                                            src: "/projects/stageflow/students.jpeg",
                                            title: "Gestion des étudiants",
                                            description:
                                                "Consultation, ajout, modification et recherche des profils étudiants.",
                                        },
                                        {
                                            src: "/projects/stageflow/companies.jpeg",
                                            title: "Gestion des entreprises",
                                            description:
                                                "Suivi des entreprises partenaires et de leurs informations.",
                                        },
                                        {
                                            src: "/projects/stageflow/offers.jpeg",
                                            title: "Gestion des offres",
                                            description:
                                                "Administration des offres et des sujets de stage disponibles.",
                                        },
                                        {
                                            src: "/projects/stageflow/assignments.jpeg",
                                            title: "Affectation des stages",
                                            description:
                                                "Affectation des étudiants et suivi des stages attribués.",
                                        },
                                        {
                                            src: "/projects/stageflow/evaluations.jpeg",
                                            title: "Évaluation des stages",
                                            description:
                                                "Gestion des notes, observations et résultats d’évaluation.",
                                        },
                                        {
                                            src: "/projects/stageflow/pdf-export.jpeg",
                                            title: "Génération des documents PDF",
                                            description:
                                                "Création automatisée des fiches et documents administratifs.",
                                        },
                                    ].map((item, index) => (
                                        <article
                                            key={item.src}
                                            className={
                                                index === 0
                                                    ? "overflow-hidden rounded-[2rem] border border-primary/25 bg-background lg:col-span-2"
                                                    : "overflow-hidden rounded-[2rem] border border-border bg-background"
                                            }
                                        >
                                            <div
                                                className={
                                                    index === 0
                                                        ? "relative aspect-[16/8] bg-white"
                                                        : "relative aspect-[16/10] bg-white"
                                                }
                                            >
                                                <Image
                                                    src={item.src}
                                                    alt={item.title}
                                                    fill
                                                    className="object-contain p-2"
                                                    sizes={
                                                        index === 0
                                                            ? "100vw"
                                                            : "(max-width: 1024px) 100vw, 50vw"
                                                    }
                                                />
                                            </div>

                                            <div className="p-6 sm:p-7">
                                                <h3 className="text-xl font-semibold text-foreground">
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

                        <section className="border-y border-border bg-surface/30 py-24">
                            <Container>
                                <div className="grid gap-6 lg:grid-cols-3">
                                    {[
                                        {
                                            eyebrow: "Conception",
                                            title: "Architecture maintenable",
                                            description:
                                                "Séparation claire des responsabilités grâce aux patterns MVC et DAO.",
                                            icon: Layers3,
                                        },
                                        {
                                            eyebrow: "Données",
                                            title: "Gestion relationnelle",
                                            description:
                                                "Modélisation MySQL, requêtes JDBC et opérations CRUD structurées.",
                                            icon: Building2,
                                        },
                                        {
                                            eyebrow: "Automatisation",
                                            title: "Documents générés",
                                            description:
                                                "Export PDF pour faciliter les traitements administratifs récurrents.",
                                            icon: FileText,
                                        },
                                    ].map((result) => {
                                        const Icon = result.icon;

                                        return (
                                            <article
                                                key={result.title}
                                                className="rounded-[2rem] border border-border bg-background p-7"
                                            >
                                                <Icon className="h-6 w-6 text-primary" />

                                                <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                                    {result.eyebrow}
                                                </p>

                                                <h3 className="mt-3 text-xl font-semibold text-foreground">
                                                    {result.title}
                                                </h3>

                                                <p className="mt-4 leading-7 text-muted-foreground">
                                                    {result.description}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </Container>
                        </section>
                    </>
                )}


                {isRecyclean && (
                    <>
                        <section className="border-y border-border bg-emerald-500/[0.03] py-24">
                            <Container>
                                <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                            Enjeu produit
                                        </p>

                                        <h2 className="mt-4 text-3xl font-bold text-foreground">
                                            Rendre le recyclage plus simple, visible et engageant
                                        </h2>
                                    </div>

                                    <div className="space-y-5 leading-8 text-muted-foreground">
                                        <p>
                                            L’accès aux informations sur le tri, les points de collecte et les
                                            bonnes pratiques reste souvent fragmenté. RecyClean Maroc rassemble
                                            ces usages dans une expérience numérique claire, accessible et pensée
                                            pour le contexte marocain.
                                        </p>

                                        <p>
                                            Le produit combine information, proximité, sensibilisation et
                                            gamification afin d’aider les utilisateurs à adopter des gestes plus
                                            responsables au quotidien.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            value: "100%",
                                            label: "Interface responsive",
                                        },
                                        {
                                            value: "7",
                                            label: "Vues produit présentées",
                                        },
                                        {
                                            value: "4",
                                            label: "Piliers d’impact",
                                        },
                                        {
                                            value: "SEO",
                                            label: "Structure optimisée",
                                        },
                                    ].map((item) => (
                                        <article
                                            key={item.label}
                                            className="rounded-2xl border border-emerald-500/15 bg-background p-5"
                                        >
                                            <p className="text-3xl font-bold text-emerald-400">
                                                {item.value}
                                            </p>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {item.label}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                        Proposition de valeur
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Une plateforme centrée sur l’usage et l’impact environnemental
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Chaque fonctionnalité répond à un besoin concret : comprendre, trouver,
                                        agir, mesurer et rester engagé dans une démarche de recyclage durable.
                                    </p>
                                </div>

                                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            title: "Points de collecte",
                                            description:
                                                "Localiser rapidement des points proches et consulter les informations utiles.",
                                            icon: MapPinned,
                                        },
                                        {
                                            title: "Services de recyclage",
                                            description:
                                                "Présenter clairement les solutions disponibles selon les besoins des utilisateurs.",
                                            icon: Recycle,
                                        },
                                        {
                                            title: "Sensibilisation",
                                            description:
                                                "Diffuser des contenus simples pour améliorer les pratiques environnementales.",
                                            icon: Leaf,
                                        },
                                        {
                                            title: "Récompenses",
                                            description:
                                                "Encourager l’engagement grâce à une logique de progression et de valorisation.",
                                            icon: Trophy,
                                        },
                                        {
                                            title: "Expérience responsive",
                                            description:
                                                "Garantir une navigation fluide sur ordinateur, tablette et smartphone.",
                                            icon: Smartphone,
                                        },
                                        {
                                            title: "Performance",
                                            description:
                                                "Construire une interface rapide et structurée avec les pratiques Next.js.",
                                            icon: Gauge,
                                        },
                                        {
                                            title: "SEO & accessibilité",
                                            description:
                                                "Améliorer la découvrabilité et concevoir une expérience utilisable par tous.",
                                            icon: SearchCheck,
                                        },
                                        {
                                            title: "Confiance utilisateur",
                                            description:
                                                "Proposer une interface cohérente, lisible et rassurante à chaque étape.",
                                            icon: ShieldCheck,
                                        },
                                    ].map((feature) => {
                                        const Icon = feature.icon;

                                        return (
                                            <article
                                                key={feature.title}
                                                className="group rounded-[1.75rem] border border-border bg-surface/45 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/35 hover:bg-surface-elevated"
                                            >
                                                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                                                    <Icon className="h-5 w-5" />
                                                </div>

                                                <h3 className="mt-5 text-lg font-semibold text-foreground">
                                                    {feature.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                    {feature.description}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </Container>
                        </section>

                        <section className="border-y border-border bg-emerald-500/[0.03] py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                        Architecture front-end
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Une architecture moderne, modulaire et responsive
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        L’interface est organisée autour de composants réutilisables et typés,
                                        avec une séparation claire entre contenu, présentation, navigation et
                                        expérience responsive.
                                    </p>
                                </div>

                                <div className="relative mt-12 grid gap-4 lg:grid-cols-5">
                                    <div className="pointer-events-none absolute left-10 right-10 top-10 hidden h-px bg-gradient-to-r from-emerald-400/20 via-emerald-400 to-emerald-400/20 lg:block" />

                                    {[
                                        {
                                            number: "01",
                                            title: "Utilisateur",
                                            description: "Navigation sur ordinateur et mobile.",
                                            icon: UsersRound,
                                        },
                                        {
                                            number: "02",
                                            title: "Next.js",
                                            description: "Routage, rendu et optimisation du produit.",
                                            icon: Globe2,
                                        },
                                        {
                                            number: "03",
                                            title: "React Components",
                                            description: "Sections réutilisables et logique d’interface.",
                                            icon: PanelsTopLeft,
                                        },
                                        {
                                            number: "04",
                                            title: "TypeScript",
                                            description: "Typage et fiabilité du code front-end.",
                                            icon: ShieldCheck,
                                        },
                                        {
                                            number: "05",
                                            title: "Tailwind CSS",
                                            description: "Design system et adaptation responsive.",
                                            icon: Palette,
                                        },
                                    ].map((step) => {
                                        const Icon = step.icon;

                                        return (
                                            <article
                                                key={step.number}
                                                className="relative rounded-[1.75rem] border border-border bg-background p-6"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                                                        <Icon className="h-5 w-5" />
                                                    </div>

                                                    <span className="font-mono text-xs text-muted-foreground">
                                                        {step.number}
                                                    </span>
                                                </div>

                                                <h3 className="mt-6 text-lg font-semibold text-foreground">
                                                    {step.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                    {step.description}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                        Expérience produit
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Du concept à une expérience web complète
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Les écrans ci-dessous montrent les principaux parcours du produit :
                                        découverte, services, localisation, impact, récompenses et prise de contact.
                                    </p>
                                </div>

                                <div className="mt-12 space-y-14">
                                    {[
                                        {
                                            src: "/projects/recyclean/home.png",
                                            title: "Accueil et proposition de valeur",
                                            description:
                                                "Une page d’entrée claire qui présente la mission, les bénéfices et les principaux appels à l’action.",
                                        },
                                        {
                                            src: "/projects/recyclean/services.png",
                                            title: "Parcours des services",
                                            description:
                                                "Une présentation structurée des services pour guider rapidement l’utilisateur vers la bonne action.",
                                        },
                                        {
                                            src: "/projects/recyclean/collection-points.png",
                                            title: "Localisation des points de collecte",
                                            description:
                                                "Une interface cartographique pensée pour faciliter la découverte de solutions de collecte à proximité.",
                                        },
                                        {
                                            src: "/projects/recyclean/recompense.png",
                                            title: "Gamification et récompenses",
                                            description:
                                                "Un mécanisme de valorisation qui transforme les gestes responsables en expérience motivante.",
                                        },
                                        {
                                            src: "/projects/recyclean/impact.png",
                                            title: "Mesure de l’impact",
                                            description:
                                                "Des indicateurs visuels qui rendent l’impact du service compréhensible et mémorable.",
                                        },
                                        {
                                            src: "/projects/recyclean/prototype.png",
                                            title: "Prototype fonctionnel",
                                            description:
                                                "Une vue produit permettant de valider la hiérarchie de l’information et les interactions principales.",
                                        },
                                        {
                                            src: "/projects/recyclean/contact.png",
                                            title: "Contact et collaboration",
                                            description:
                                                "Un parcours simple pour faciliter les demandes, les partenariats et les opportunités de collaboration.",
                                        },
                                    ].map((item, index) => (
                                        <article
                                            key={item.src}
                                            className="grid overflow-hidden rounded-[2rem] border border-border bg-surface/35 lg:grid-cols-[1.18fr_0.82fr]"
                                        >
                                            <div
                                                className={`relative min-h-[280px] bg-white sm:min-h-[420px] ${index % 2 === 1 ? "lg:order-2" : ""
                                                    }`}
                                            >
                                                <Image
                                                    src={item.src}
                                                    alt={item.title}
                                                    fill
                                                    className="object-contain p-3 sm:p-5"
                                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                                />
                                            </div>

                                            <div
                                                className={`flex flex-col justify-center p-7 sm:p-10 ${index % 2 === 1 ? "lg:order-1" : ""
                                                    }`}
                                            >
                                                <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <h3 className="mt-4 text-2xl font-bold text-foreground">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-4 leading-8 text-muted-foreground">
                                                    {item.description}
                                                </p>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </Container>
                        </section>

                        <section className="border-y border-border bg-emerald-500/[0.03] py-24">
                            <Container>
                                <div className="grid gap-8 lg:grid-cols-2">
                                    <article className="rounded-[2rem] border border-border bg-background p-7 sm:p-8">
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                            Compétences développées
                                        </p>

                                        <h2 className="mt-4 text-2xl font-bold text-foreground">
                                            Une démarche complète de conception web
                                        </h2>

                                        <div className="mt-7 space-y-4">
                                            {[
                                                "Architecture de composants React",
                                                "Développement Next.js et TypeScript",
                                                "Conception responsive avec Tailwind CSS",
                                                "Hiérarchie visuelle et expérience utilisateur",
                                                "Optimisation des performances et du SEO",
                                                "Gestion d’un projet web avec Git et GitHub",
                                            ].map((skill) => (
                                                <div key={skill} className="flex items-start gap-3">
                                                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-400" />

                                                    <span className="leading-7 text-muted-foreground">
                                                        {skill}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </article>

                                    <article className="rounded-[2rem] border border-emerald-400/20 bg-emerald-400/5 p-7 sm:p-8">
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                                            Résultat
                                        </p>

                                        <h2 className="mt-4 text-2xl font-bold text-foreground">
                                            Un produit cohérent, accessible et orienté impact
                                        </h2>

                                        <p className="mt-6 leading-8 text-foreground/80">
                                            RecyClean Maroc démontre ma capacité à transformer un besoin sociétal
                                            en expérience numérique structurée, à concevoir une identité visuelle
                                            cohérente et à développer une interface moderne adaptée à plusieurs
                                            tailles d’écran.
                                        </p>

                                        <div className="mt-7 flex flex-wrap gap-2">
                                            {["Responsive", "Modulaire", "Accessible", "SEO", "Éco-responsable"].map(
                                                (tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
                                                    >
                                                        {tag}
                                                    </span>
                                                ),
                                            )}
                                        </div>
                                    </article>
                                </div>
                            </Container>
                        </section>
                    </>
                )}


                {isIndustrialDashboard && (
                    <>
                        <section className="border-y border-border bg-violet-500/[0.035] py-24">
                            <Container>
                                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                                    <div>
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                            Contexte métier
                                        </p>

                                        <h2 className="mt-4 text-3xl font-bold text-foreground">
                                            Centraliser les indicateurs industriels pour décider plus vite
                                        </h2>
                                    </div>

                                    <div className="space-y-5 leading-8 text-muted-foreground">
                                        <p>
                                            Les données de production, de qualité, de maintenance et d’alertes
                                            sont souvent dispersées dans plusieurs sources. Cette fragmentation
                                            complique le suivi quotidien et ralentit l’identification des anomalies.
                                        </p>

                                        <p>
                                            Le dashboard apporte une vue consolidée et interactive des performances,
                                            afin de faciliter le pilotage opérationnel et l’analyse des tendances.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            value: "4",
                                            label: "Vues décisionnelles",
                                        },
                                        {
                                            value: "15+",
                                            label: "Indicateurs suivis",
                                        },
                                        {
                                            value: "100%",
                                            label: "Filtres interactifs",
                                        },
                                        {
                                            value: "BI",
                                            label: "Aide à la décision",
                                        },
                                    ].map((item) => (
                                        <article
                                            key={item.label}
                                            className="rounded-2xl border border-violet-400/15 bg-background p-5"
                                        >
                                            <p className="text-3xl font-bold text-violet-400">
                                                {item.value}
                                            </p>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {item.label}
                                            </p>
                                        </article>
                                    ))}
                                </div>
                            </Container>
                        </section>

                        <section className="py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                        Indicateurs clés
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Une lecture claire de la performance industrielle
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Le modèle analytique regroupe les principaux axes de supervision afin de
                                        donner une vision rapide, fiable et exploitable aux responsables industriels.
                                    </p>
                                </div>

                                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                    {[
                                        {
                                            title: "Production",
                                            description:
                                                "Suivi des volumes, de l’évolution journalière et des performances par atelier.",
                                            icon: Factory,
                                        },
                                        {
                                            title: "Qualité",
                                            description:
                                                "Contrôle du taux de qualité et identification des variations significatives.",
                                            icon: GaugeCircle,
                                        },
                                        {
                                            title: "Maintenance",
                                            description:
                                                "Analyse des interventions et de la disponibilité des équipements.",
                                            icon: Wrench,
                                        },
                                        {
                                            title: "Alertes",
                                            description:
                                                "Priorisation des anomalies selon leur atelier et leur niveau de sévérité.",
                                            icon: BellRing,
                                        },
                                    ].map((feature) => {
                                        const Icon = feature.icon;

                                        return (
                                            <article
                                                key={feature.title}
                                                className="group rounded-[1.75rem] border border-border bg-surface/45 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/35"
                                            >
                                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10 text-violet-400">
                                                    <Icon className="h-5 w-5" />
                                                </div>

                                                <h3 className="mt-6 text-lg font-semibold text-foreground">
                                                    {feature.title}
                                                </h3>

                                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                                    {feature.description}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </Container>
                        </section>

                        <section className="border-y border-border bg-surface/25 py-24">
                            <Container>
                                <div className="max-w-3xl">
                                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                        Expérience analytique
                                    </p>

                                    <h2 className="mt-4 text-3xl font-bold text-foreground">
                                        Quatre vues complémentaires pour superviser l’activité
                                    </h2>

                                    <p className="mt-5 leading-8 text-muted-foreground">
                                        Chaque page du rapport répond à un besoin précis : synthèse exécutive,
                                        production, maintenance et suivi des alertes critiques.
                                    </p>
                                </div>

                                <div className="mt-12 space-y-14">
                                    {[
                                        {
                                            src: "/projects/industrial-dashboard/executive_dashboard.png",
                                            title: "Vue exécutive",
                                            description:
                                                "Une synthèse des principaux KPI industriels pour comprendre rapidement l’état global des opérations.",
                                        },
                                        {
                                            src: "/projects/industrial-dashboard/production_dashboard.png",
                                            title: "Analyse de la production",
                                            description:
                                                "Une lecture détaillée des volumes produits, des tendances temporelles et des résultats par atelier.",
                                        },
                                        {
                                            src: "/projects/industrial-dashboard/maintenance_dashboard.png",
                                            title: "Pilotage de la maintenance",
                                            description:
                                                "Un suivi des interventions, des équipements concernés et des indicateurs de disponibilité des machines.",
                                        },
                                        {
                                            src: "/projects/industrial-dashboard/alerts_dashboard.png",
                                            title: "Supervision des alertes",
                                            description:
                                                "Une vue dédiée à la criticité, à la répartition et à l’évolution des alertes pour accélérer les actions correctives.",
                                        },
                                    ].map((item, index) => (
                                        <article
                                            key={item.src}
                                            className="grid overflow-hidden rounded-[2rem] border border-border bg-background lg:grid-cols-[1.16fr_0.84fr]"
                                        >
                                            <div
                                                className={`relative min-h-[300px] bg-white sm:min-h-[450px] ${index % 2 === 1 ? "lg:order-2" : ""
                                                    }`}
                                            >
                                                <Image
                                                    src={item.src}
                                                    alt={item.title}
                                                    fill
                                                    className="object-contain p-3 sm:p-5"
                                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                                />
                                            </div>

                                            <div
                                                className={`flex flex-col justify-center p-7 sm:p-10 ${index % 2 === 1 ? "lg:order-1" : ""
                                                    }`}
                                            >
                                                <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <h3 className="mt-4 text-2xl font-bold text-foreground">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-4 leading-8 text-muted-foreground">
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
                                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                                    <article className="rounded-[2rem] border border-border bg-surface/40 p-7 sm:p-8">
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                            Démarche BI
                                        </p>

                                        <h2 className="mt-4 text-2xl font-bold text-foreground">
                                            De la donnée brute à l’indicateur décisionnel
                                        </h2>

                                        <div className="mt-7 space-y-4">
                                            {[
                                                "Connexion aux données industrielles",
                                                "Nettoyage et préparation avec Power Query",
                                                "Modélisation relationnelle des tables",
                                                "Création des mesures et KPI avec DAX",
                                                "Conception des pages et interactions",
                                                "Validation de la lisibilité et des filtres",
                                            ].map((step) => (
                                                <div key={step} className="flex items-start gap-3">
                                                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-violet-400" />
                                                    <span className="leading-7 text-muted-foreground">
                                                        {step}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </article>

                                    <article className="rounded-[2rem] border border-violet-400/20 bg-violet-400/5 p-7 sm:p-8">
                                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                            Stack analytique
                                        </p>

                                        <h2 className="mt-4 text-2xl font-bold text-foreground">
                                            Des outils spécialisés pour transformer les données en décisions
                                        </h2>

                                        <div className="mt-7 grid gap-3 sm:grid-cols-2">
                                            {[
                                                { label: "Power BI", icon: BarChart3 },
                                                { label: "Power Query", icon: SlidersHorizontal },
                                                { label: "DAX", icon: GaugeCircle },
                                                { label: "SQL", icon: Database },
                                                { label: "PostgreSQL", icon: Database },
                                                { label: "Data Modeling", icon: Layers3 },
                                            ].map((tool) => {
                                                const Icon = tool.icon;

                                                return (
                                                    <div
                                                        key={tool.label}
                                                        className="flex items-center gap-3 rounded-2xl border border-border bg-background/70 p-4"
                                                    >
                                                        <Icon className="h-5 w-5 text-violet-400" />
                                                        <span className="font-medium text-foreground">
                                                            {tool.label}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </article>
                                </div>
                            </Container>
                        </section>

                        <section className="border-y border-border bg-violet-500/[0.035] py-24">
                            <Container>
                                <div className="grid gap-5 md:grid-cols-3">
                                    {[
                                        {
                                            eyebrow: "Lisibilité",
                                            title: "KPI centralisés",
                                            description:
                                                "Une vue unique pour consulter les indicateurs essentiels sans parcourir plusieurs sources.",
                                            icon: LayoutDashboard,
                                        },
                                        {
                                            eyebrow: "Réactivité",
                                            title: "Décision accélérée",
                                            description:
                                                "Des filtres et visualisations interactives qui facilitent l’analyse et la comparaison.",
                                            icon: Zap,
                                        },
                                        {
                                            eyebrow: "Pilotage",
                                            title: "Suivi opérationnel",
                                            description:
                                                "Une meilleure visibilité sur la production, la maintenance et les alertes critiques.",
                                            icon: BarChart3,
                                        },
                                    ].map((result) => {
                                        const Icon = result.icon;

                                        return (
                                            <article
                                                key={result.title}
                                                className="rounded-[2rem] border border-border bg-background p-7"
                                            >
                                                <Icon className="h-6 w-6 text-violet-400" />

                                                <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
                                                    {result.eyebrow}
                                                </p>

                                                <h3 className="mt-3 text-xl font-semibold text-foreground">
                                                    {result.title}
                                                </h3>

                                                <p className="mt-4 leading-7 text-muted-foreground">
                                                    {result.description}
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </Container>
                        </section>
                    </>
                )}

                <section className="border-y border-border bg-surface/30 py-24">
                    <Container>
                        <div className="grid gap-8 lg:grid-cols-2">
                            <article className="rounded-[2rem] border border-border bg-background p-7 sm:p-8">
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                    Compétences
                                </p>

                                <h2 className="mt-4 text-2xl font-bold text-foreground">
                                    Compétences mobilisées
                                </h2>

                                <div className="mt-7 space-y-4">
                                    {project.skills.map((skill) => (
                                        <div
                                            key={skill}
                                            className="flex items-start gap-3"
                                        >
                                            <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />

                                            <span className="leading-7 text-muted-foreground">
                                                {skill}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </article>

                            <article className="rounded-[2rem] border border-primary/20 bg-primary/5 p-7 sm:p-8">
                                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                    Résultat
                                </p>

                                <h2 className="mt-4 text-2xl font-bold text-foreground">
                                    Une réalisation fonctionnelle et documentée
                                </h2>

                                <p className="mt-6 leading-8 text-foreground/80">
                                    Le projet démontre ma capacité à transformer
                                    un besoin fonctionnel en solution technique
                                    structurée, à sélectionner les technologies
                                    adaptées et à documenter les choix réalisés.
                                </p>
                            </article>
                        </div>
                    </Container>
                </section>

                <section className="py-24">
                    <Container>
                        <Link
                            href={`/projects/${nextProject.slug}`}
                            className="group block rounded-[2rem] border border-border bg-surface/50 p-7 transition hover:border-primary/40 sm:p-10"
                        >
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                                Projet suivant
                            </p>

                            <div className="mt-4 flex items-center justify-between gap-5">
                                <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                                    {nextProject.title.fr}
                                </h2>

                                <ArrowRight className="h-6 w-6 shrink-0 text-primary transition group-hover:translate-x-1" />
                            </div>
                        </Link>
                    </Container>
                </section>
            </main>
        </PageTransition>
    );
}