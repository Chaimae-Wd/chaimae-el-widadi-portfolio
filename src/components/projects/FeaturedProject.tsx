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
            className="overflow-hidden rounded-[2.25rem] border border-primary/20 bg-surface/60 shadow-2xl backdrop-blur-xl"
        >
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative min-h-[320px] overflow-hidden lg:min-h-[570px]">
                    <Image
                        src={project.cover}
                        alt={project.title[locale]}
                        fill
                        priority
                        className="object-cover transition duration-700 hover:scale-[1.02]"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/30" />

                    <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                        {locale === "fr" ? "Projet principal" : "Featured project"}
                    </div>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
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

                    <h3 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {project.title[locale]}
                    </h3>

                    <p className="mt-4 text-lg font-medium text-foreground/80">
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

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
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
                                className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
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