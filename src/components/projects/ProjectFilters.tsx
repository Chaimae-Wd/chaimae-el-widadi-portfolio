"use client";

import type { ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

export type ProjectFilter =
    | "all"
    | ProjectCategory;

type ProjectFiltersProps = {
    activeFilter: ProjectFilter;
    onChange: (
        filter: ProjectFilter,
    ) => void;
    locale: "fr" | "en";
};

const filters: {
    value: ProjectFilter;
    label: {
        fr: string;
        en: string;
    };
}[] = [
        {
            value: "all",
            label: {
                fr: "Tous",
                en: "All",
            },
        },
        {
            value: "data-engineering",
            label: {
                fr: "Data Engineering",
                en: "Data Engineering",
            },
        },
        {
            value: "information-systems",
            label: {
                fr: "Systèmes d’information",
                en: "Information Systems",
            },
        },
        {
            value: "business-intelligence",
            label: {
                fr: "Business Intelligence",
                en: "Business Intelligence",
            },
        },
        {
            value: "web-development",
            label: {
                fr: "Développement web",
                en: "Web Development",
            },
        },
        {
            value: "artificial-intelligence",
            label: {
                fr: "IA",
                en: "AI",
            },
        },
        {
            value: "software-engineering",
            label: {
                fr: "Logiciel",
                en: "Software",
            },
        },
    ];

export default function ProjectFilters({
    activeFilter,
    onChange,
    locale,
}: ProjectFiltersProps) {
    return (
        <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0">
            <div className="flex min-w-max gap-2 sm:min-w-0 sm:flex-wrap">
                {filters.map((filter) => {
                    const isActive =
                        filter.value === activeFilter;

                    return (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() =>
                                onChange(filter.value)
                            }
                            className={cn(
                                "whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition",
                                isActive
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-primary",
                            )}
                        >
                            {filter.label[locale]}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}