export type SkillLevel = "practice" | "learning" | "foundation";

export type Technology = {
    name: string;
    level: SkillLevel;
};

export type TechnologyGroup = {
    key:
    | "languages"
    | "data"
    | "cloud"
    | "databases"
    | "analytics"
    | "engineering";
    technologies: Technology[];
};

export const technologyGroups: TechnologyGroup[] = [
    {
        key: "languages",
        technologies: [
            {
                name: "Python",
                level: "practice",
            },
            {
                name: "SQL",
                level: "practice",
            },
            {
                name: "TypeScript",
                level: "learning",
            },
            {
                name: "JavaScript",
                level: "foundation",
            },
            {
                name: "C",
                level: "foundation",
            },
        ],
    },

    {
        key: "data",
        technologies: [
            {
                name: "Apache Spark",
                level: "practice",
            },
            {
                name: "Apache Kafka",
                level: "practice",
            },
            {
                name: "Apache Airflow",
                level: "practice",
            },
            {
                name: "Delta Lake",
                level: "practice",
            },
            {
                name: "ETL / ELT",
                level: "practice",
            },
        ],
    },

    {
        key: "cloud",
        technologies: [
            {
                name: "Microsoft Azure",
                level: "learning",
            },
            {
                name: "Docker",
                level: "practice",
            },
            {
                name: "Docker Compose",
                level: "practice",
            },
            {
                name: "GitHub",
                level: "practice",
            },
            {
                name: "Vercel",
                level: "learning",
            },
        ],
    },

    {
        key: "databases",
        technologies: [
            {
                name: "PostgreSQL",
                level: "practice",
            },
            {
                name: "MySQL",
                level: "foundation",
            },
            {
                name: "Data Modeling",
                level: "practice",
            },
            {
                name: "SQL Server",
                level: "learning",
            },
        ],
    },

    {
        key: "analytics",
        technologies: [
            {
                name: "Pandas",
                level: "practice",
            },
            {
                name: "NumPy",
                level: "practice",
            },
            {
                name: "Matplotlib",
                level: "practice",
            },
            {
                name: "Power BI",
                level: "practice",
            },
            {
                name: "Streamlit",
                level: "practice",
            },
            {
                name: "Machine Learning",
                level: "learning",
            },
        ],
    },

    {
        key: "engineering",
        technologies: [
            {
                name: "Git",
                level: "practice",
            },
            {
                name: "GitHub",
                level: "practice",
            },
            {
                name: "Next.js",
                level: "learning",
            },
            {
                name: "Tailwind CSS",
                level: "learning",
            },
            {
                name: "UML",
                level: "foundation",
            },
            {
                name: "Agile",
                level: "foundation",
            },
        ],
    },
];