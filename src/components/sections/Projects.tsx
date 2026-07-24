"use client";

import Container from "@/components/common/Container";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectCard from "@/components/projects/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";
import { projects } from "@/data/projects";

export default function Projects() {
    const { locale } = useLanguage();

    const featuredProject = projects.find(
        (project) => project.featured,
    );

    const otherProjects = projects.filter(
        (project) => !project.featured,
    );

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
                            ? "Des projets conçus pour résoudre des problématiques concrètes"
                            : "Projects designed to solve real-world challenges"
                    }
                    description={
                        locale === "fr"
                            ? "Une sélection de réalisations en Data Engineering, systèmes d’information, Business Intelligence, développement web et ingénierie logicielle."
                            : "A selection of work in Data Engineering, information systems, Business Intelligence, web development and software engineering."
                    }
                />

                {featuredProject && (
                    <div className="mt-14">
                        <FeaturedProject project={featuredProject} />
                    </div>
                )}

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {otherProjects.map((project, index) => (
                        <ProjectCard
                            key={project.slug}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}