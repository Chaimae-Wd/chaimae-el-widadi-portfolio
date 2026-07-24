export type ProjectCategory =
    | "data-engineering"
    | "information-systems"
    | "business-intelligence"
    | "web-development"
    | "artificial-intelligence"
    | "software-engineering";

export type Project = {
    slug: string;
    featured?: boolean;
    category: ProjectCategory;
    year: string;
    duration?: string;

    title: {
        fr: string;
        en: string;
    };

    subtitle: {
        fr: string;
        en: string;
    };

    description: {
        fr: string;
        en: string;
    };

    technologies: string[];
    skills: string[];

    cover: string;
    github?: string;
    demo?: string;
};

export const projects: Project[] = [
    {
        slug: "industrial-lakehouse",
        featured: true,
        category: "data-engineering",
        year: "2026",
        duration: "1 mois",

        title: {
            fr: "Plateforme Lakehouse Industrielle",
            en: "Industrial Lakehouse Platform",
        },

        subtitle: {
            fr: "Plateforme batch et streaming pour l’analyse de données industrielles",
            en: "Batch and streaming platform for industrial data analytics",
        },

        description: {
            fr: "Conception et implémentation d’une plateforme Lakehouse moderne permettant de centraliser des données de production, de maintenance et de capteurs, de les traiter en batch et en temps réel, puis de les valoriser dans des tableaux de bord décisionnels.",
            en: "Design and implementation of a modern Lakehouse platform for centralizing production, maintenance and sensor data, processing it through batch and real-time pipelines, and delivering decision-ready dashboards.",
        },

        technologies: [
            "Microsoft Azure",
            "Apache Spark",
            "Apache Kafka",
            "Apache Airflow",
            "Delta Lake",
            "PostgreSQL",
            "Docker",
            "Power BI",
        ],

        skills: [
            "Data Engineering",
            "Lakehouse Architecture",
            "ETL / ELT",
            "Batch Processing",
            "Stream Processing",
            "Pipeline Orchestration",
            "Data Modeling",
            "Business Intelligence",
        ],

        cover: "/projects/lakehouse/cover.png",
        github: "LIEN_DIRECT_DU_DEPOT_LAKEHOUSE",
    },

    {
        slug: "stageflow",
        category: "information-systems",
        year: "2026",

        title: {
            fr: "StageFlow — Gestion des stages étudiants",
            en: "StageFlow — Student Internship Management",
        },

        subtitle: {
            fr: "Application desktop Java de gestion complète des stages",
            en: "Java desktop application for complete internship management",
        },

        description: {
            fr: "Application desktop permettant de gérer les étudiants, les entreprises, les offres, les affectations, les évaluations et la génération de fiches PDF à travers une architecture MVC et DAO.",
            en: "Desktop application for managing students, companies, internship offers, assignments, evaluations and PDF documents through MVC and DAO architectures.",
        },

        technologies: [
            "Java",
            "JavaFX",
            "Maven",
            "MySQL",
            "JDBC",
            "FXML",
            "CSS",
            "iTextPDF",
        ],

        skills: [
            "Object-Oriented Programming",
            "MVC Architecture",
            "DAO Pattern",
            "Database Design",
            "CRUD Operations",
            "Software Testing",
        ],

        cover: "/projects/stageflow/cover.png",
        github: "https://github.com/Chaimae-Wd/StageFlow",
    },

    {
        slug: "recyclean-maroc",
        category: "web-development",
        year: "2026",

        title: {
            fr: "RecyClean Maroc",
            en: "RecyClean Morocco",
        },

        subtitle: {
            fr: "Plateforme numérique dédiée au recyclage et à l’environnement",
            en: "Digital platform dedicated to recycling and environmental services",
        },

        description: {
            fr: "Conception d’une plateforme web responsive visant à faciliter l’accès aux services de recyclage et à sensibiliser les utilisateurs aux pratiques environnementales responsables.",
            en: "Design of a responsive web platform that facilitates access to recycling services and promotes environmentally responsible practices.",
        },

        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Responsive Design",
        ],

        skills: [
            "Frontend Development",
            "UI/UX Design",
            "Component Architecture",
            "Responsive Web Design",
            "GitHub",
        ],

        cover: "/projects/recyclean/cover.png",
        github: "LIEN_DIRECT_DU_DEPOT_RECYCLEAN",
        demo: "LIEN_DIRECT_DE_LA_DEMO",
    },

    {
        slug: "industrial-dashboard",
        category: "business-intelligence",
        year: "2026",

        title: {
            fr: "Dashboard de supervision industrielle",
            en: "Industrial Monitoring Dashboard",
        },

        subtitle: {
            fr: "Analyse visuelle des performances de production et de maintenance",
            en: "Visual analysis of production and maintenance performance",
        },

        description: {
            fr: "Création d’un tableau de bord interactif permettant de suivre la production, la qualité, la consommation énergétique, les opérations de maintenance et les alertes critiques.",
            en: "Development of an interactive dashboard for monitoring production, quality, energy consumption, maintenance operations and critical alerts.",
        },

        technologies: ["Power BI", "SQL", "PostgreSQL", "Data Modeling"],

        skills: [
            "Business Intelligence",
            "KPI Design",
            "Data Visualization",
            "Dashboard Design",
            "Decision Support",
        ],

        cover: "/projects/industrial-dashboard/cover.png",
        github: "https://github.com/Chaimae-Wd",
    },

    {
        slug: "image-processing-studio",
        category: "artificial-intelligence",
        year: "2025",

        title: {
            fr: "Studio de traitement d’images",
            en: "Image Processing Studio",
        },

        subtitle: {
            fr: "Application d’exploration des techniques fondamentales de vision",
            en: "Application for exploring fundamental computer vision techniques",
        },

        description: {
            fr: "Développement d’une application permettant d’appliquer des traitements sur des images : amélioration, filtrage, transformation, segmentation et visualisation des résultats.",
            en: "Development of an application for applying image enhancement, filtering, transformation, segmentation and result visualization techniques.",
        },

        technologies: ["Python", "OpenCV", "NumPy", "Matplotlib"],

        skills: [
            "Image Processing",
            "Computer Vision",
            "Numerical Computing",
            "Data Visualization",
            "Algorithm Implementation",
        ],

        cover: "/projects/image-processing/cover.png",
        github: "https://github.com/Chaimae-Wd",
    },

    {
        slug: "hospital-information-system",
        category: "software-engineering",
        year: "2025",

        title: {
            fr: "Système d’information hospitalier",
            en: "Hospital Information Management System",
        },

        subtitle: {
            fr: "Application de gestion hospitalière développée en langage C",
            en: "Hospital management application developed in C",
        },

        description: {
            fr: "Développement d’une application structurée permettant de gérer les patients, le personnel médical et les informations de soins à travers des structures de données adaptées.",
            en: "Development of a structured application for managing patients, medical staff and healthcare information using appropriate data structures.",
        },

        technologies: [
            "C",
            "Data Structures",
            "File Management",
            "Procedural Programming",
        ],

        skills: [
            "Algorithm Design",
            "Memory Management",
            "Data Structures",
            "Modular Programming",
            "Problem Solving",
        ],

        cover: "/projects/hospital/cover.png",
        github: "https://github.com/Chaimae-Wd",
    },
];

export function getProjectBySlug(slug: string) {
    return projects.find((project) => project.slug === slug);
}

export const projectCategoryLabels: Record<
    ProjectCategory,
    {
        fr: string;
        en: string;
    }
> = {
    "data-engineering": {
        fr: "Data Engineering",
        en: "Data Engineering",
    },

    "information-systems": {
        fr: "Systèmes d’information",
        en: "Information Systems",
    },

    "business-intelligence": {
        fr: "Business Intelligence",
        en: "Business Intelligence",
    },

    "web-development": {
        fr: "Développement web",
        en: "Web Development",
    },

    "artificial-intelligence": {
        fr: "Intelligence artificielle",
        en: "Artificial Intelligence",
    },

    "software-engineering": {
        fr: "Ingénierie logicielle",
        en: "Software Engineering",
    },
};