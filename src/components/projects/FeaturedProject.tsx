"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    CalendarDays,
    Clock3,
    Layers3,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

import type { Project } from "@/data/projects";
import { useLanguage } from "@/contexts/LanguageContext";

type FeaturedProjectProps = {
    project: Project;
};

export default function FeaturedProject({
    project,
}: FeaturedProjectProps) {
    const { locale } = useLanguage();

    return (
        <motion.article
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="premium-card group overflow-hidden rounded-[1.75rem] border border-primary/20 bg-surface/60 shadow-2xl backdrop-blur-xl sm:rounded-[2.25rem]"
        >
            <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[240px] overflow-hidden sm:min-h-[360px] lg:min-h-[460px] xl:min-h-[570px]">
                    <Image
                        src={project.cover}
                        alt={project.title[locale]}
                        fill
                        priority
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                        sizes="(max-width:640px) 100vw, (max-width:1280px) 100vw, 60vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent xl:bg-gradient-to-r xl:from-transparent xl:to-background/30" />

                    <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:left-5 sm:top-5">
                        {locale === "fr"
                            ? "Projet principal"
                            : "Featured project"}
                    </div>
                </div>

                <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10 xl:p-12">
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4 text-primary" />
                            {project.year}
                        </span>

                        {project.duration && (
                            <span className="flex items-center gap-2">
                                <Clock3 className="h-4 w-4 text-primary" />
                                {project.duration}
                            </span>
                        )}

                        <span className="flex items-center gap-2">
                            <Layers3 className="h-4 w-4 text-primary" />
                            Data Engineering
                        </span>
                    </div>

                    <h3 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl xl:text-5xl">
                        {project.title[locale]}
                    </h3>

                    <p className="mt-4 text-base font-medium leading-7 text-foreground/80 sm:text-lg">
                        {project.subtitle[locale]}
                    </p>

                    <p className="mt-6 leading-8 text-muted-foreground">
                        {project.description[locale]}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                            <span
                                key={technology}
                                className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-medium text-foreground"
                            >
                                {technology}
                            </span>
                        ))}
                    </div>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:w-auto"
                        >
                            {locale === "fr"
                                ? "Voir l’étude de cas"
                                : "View case study"}

                            <ArrowUpRight className="h-4 w-4" />
                        </Link>

                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary sm:w-auto"
                            >
                                <FaGithub className="h-4 w-4" />
                                GitHub
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}