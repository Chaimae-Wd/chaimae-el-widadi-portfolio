"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import Container from "@/components/common/Container";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilters, {
    type ProjectFilter,
} from "@/components/projects/ProjectFilters";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/data/projects";

export default function Projects() {
    const { locale } = useLanguage();
    const [activeFilter, setActiveFilter] =
        useState<ProjectFilter>("all");

    const featuredProject = projects.find(
        (project) => project.featured,
    );

    const otherProjects = projects.filter(
        (project) => !project.featured,
    );

    const filteredProjects = useMemo(() => {
        if (activeFilter === "all") {
            return otherProjects;
        }

        return otherProjects.filter(
            (project) => project.category === activeFilter,
        );
    }, [activeFilter, otherProjects]);

    return (
        <section
            id="projects"
            className="relative scroll-mt-24 border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[-10rem] top-40 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[130px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={
                        locale === "fr"
                            ? "Projets sélectionnés"
                            : "Selected projects"
                    }
                    title={
                        locale === "fr"
                            ? "Des solutions conçues autour de problématiques concrètes"
                            : "Solutions designed around real-world challenges"
                    }
                    description={
                        locale === "fr"
                            ? "Une sélection de projets en Data Engineering, systèmes d’information, Business Intelligence, développement web, intelligence artificielle et ingénierie logicielle."
                            : "A selection of projects in Data Engineering, information systems, Business Intelligence, web development, artificial intelligence and software engineering."
                    }
                />

                {featuredProject && (
                    <div className="mt-14">
                        <FeaturedProject project={featuredProject} />
                    </div>
                )}

                <div className="mt-14 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                            {locale === "fr"
                                ? "Autres réalisations"
                                : "Other work"}
                        </p>

                        <h3 className="mt-3 text-2xl font-bold text-foreground">
                            {locale === "fr"
                                ? "Explorer mes projets"
                                : "Explore my projects"}
                        </h3>
                    </div>

                    <ProjectFilters
                        activeFilter={activeFilter}
                        onChange={setActiveFilter}
                        locale={locale}
                    />
                </div>

                <motion.div
                    layout
                    className="mt-8 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2"                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.slug}
                                initial={{
                                    opacity: 0,
                                    scale: 0.97,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 0.97,
                                }}
                                transition={{
                                    duration: 0.25,
                                }}
                            >
                                <ProjectCard
                                    project={project}
                                    index={index}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredProjects.length === 0 && (
                    <div className="mt-10 rounded-3xl border border-dashed border-border p-10 text-center">
                        <p className="text-muted-foreground">
                            {locale === "fr"
                                ? "Aucun projet disponible dans cette catégorie."
                                : "No project is available in this category."}
                        </p>
                    </div>
                )}
            </Container>
        </section>
    );
}