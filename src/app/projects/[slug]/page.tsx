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
        ...(project.github
            ? {
                codeRepository: project.github,
            }
            : {}),
    };

    return (
        <PageTransition>
            <JsonLd data={projectJsonLd} />

            <main className="min-h-screen bg-background pb-24"></main>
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
                                    {project.github && (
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

                                    {project.demo && (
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
                                    className="object-cover"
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