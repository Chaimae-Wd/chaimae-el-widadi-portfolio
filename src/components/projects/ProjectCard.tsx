"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

import { useLanguage } from "@/contexts/LanguageContext";
import {
    projectCategoryLabels,
    type Project,
} from "@/data/projects";

type ProjectCardProps = {
    project: Project;
    index: number;
};

export default function ProjectCard({
    project,
    index,
}: ProjectCardProps) {
    const { locale } = useLanguage();

    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 28,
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
            className="premium-card group flex h-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-border bg-surface/60 backdrop-blur-xl transition duration-300 hover:border-primary/40 hover:shadow-2xl sm:rounded-[2rem]"
        >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                    src={project.cover}
                    alt={project.title[locale]}
                    fill
                    className="object-cover transition duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    {project.year}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs sm:tracking-[0.18em]">
                    {projectCategoryLabels[project.category][locale]}
                </p>

                <h3 className="mt-3 break-words text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {project.title[locale]}
                </h3>

                <p className="mt-2 break-words text-sm font-medium leading-6 text-foreground/80">
                    {project.subtitle[locale]}
                </p>

                <p className="mt-4 line-clamp-4 text-sm leading-7 text-muted-foreground sm:line-clamp-3">
                    {project.description[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies
                        .slice(0, 5)
                        .map((technology) => (
                            <span
                                key={technology}
                                className="max-w-full break-words rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs leading-5 text-muted-foreground"
                            >
                                {technology}
                            </span>
                        ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl text-sm font-semibold text-primary transition hover:gap-3"
                    >
                        {locale === "fr"
                            ? "Voir le projet"
                            : "View project"}

                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </Link>

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`GitHub — ${project.title[locale]}`}
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                        >
                            <FaGithub className="h-4 w-4" />
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}