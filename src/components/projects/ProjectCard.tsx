"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

import {
    projectCategoryLabels,
    type Project,
} from "@/data/projects";

import { useLanguage } from "@/contexts/LanguageContext";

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
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.55,
                delay: index * 0.07,
            }}
            className="group overflow-hidden rounded-[2rem] border border-border bg-surface/60 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
        >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <Image
                    src={project.cover}
                    alt={project.title[locale]}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                    {project.year}
                </span>
            </div>

            <div className="p-6 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {projectCategoryLabels[project.category][locale]}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-foreground sm:text-2xl">
                    {project.title[locale]}
                </h3>

                <p className="mt-2 text-sm font-medium text-foreground/80">
                    {project.subtitle[locale]}
                </p>

                <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted-foreground">
                    {project.description[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((technology) => (
                        <span
                            key={technology}
                            className="rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs text-muted-foreground"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                    >
                        {locale === "fr" ? "Voir le projet" : "View project"}

                        <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="rounded-xl border border-border p-2.5 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                        >
                            <FaGithub className="h-4 w-4" />
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    );
}