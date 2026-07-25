export type Locale = "fr" | "en";

export type LocalizedText = {
    fr: string;
    en: string;
};

export type TimelineEntry = {
    year: string;
    period?: LocalizedText;
    title: LocalizedText;
    institution?: LocalizedText;
    description: LocalizedText;
    highlights: {
        fr: string[];
        en: string[];
    };
    status?: "completed" | "current" | "future";
};

export type Certification = {
    name: string;
    issuer: string;
    year: string;
    description: LocalizedText;

    credentialId?: string;
    credentialUrl?: string;
    expiration?: LocalizedText;
};

export type Language = {
    name: LocalizedText;
    level: LocalizedText;
    code: string;
};

export const timelineEntries: TimelineEntry[] = [
    {
        year: "2023",
        period: {
            fr: "2023 – 2025",
            en: "2023 – 2025",
        },
        title: {
            fr: "Cycle préparatoire intégré",
            en: "Integrated Preparatory Cycle",
        },
        institution: {
            fr: "ENSA Khouribga",
            en: "ENSA Khouribga",
        },
        description: {
            fr: "Début de mon parcours d’ingénieure à l’École Nationale des Sciences Appliquées de Khouribga, avec une formation scientifique et technique pluridisciplinaire.",
            en: "Beginning of my engineering journey at the National School of Applied Sciences of Khouribga, with multidisciplinary scientific and technical training.",
        },
        highlights: {
            fr: [
                "Algorithmique et programmation en C",
                "Mathématiques appliquées",
                "Physique et sciences de l’ingénieur",
                "Méthodes de résolution de problèmes",
            ],
            en: [
                "Algorithms and C programming",
                "Applied mathematics",
                "Physics and engineering sciences",
                "Problem-solving methodologies",
            ],
        },
        status: "completed",
    },

    {
        year: "2025",
        period: {
            fr: "2025 – 2028",
            en: "2025 – 2028",
        },
        title: {
            fr: "Cycle ingénieur MGSI",
            en: "Information Systems Engineering",
        },
        institution: {
            fr: "ENSA Khouribga",
            en: "ENSA Khouribga",
        },
        description: {
            fr: "Intégration de la filière Management et Gouvernance des Systèmes d’Information, avec une orientation progressive vers le Data Engineering, le Cloud et la Business Intelligence.",
            en: "Joined the Information Systems Management and Governance engineering program, with a progressive focus on Data Engineering, Cloud and Business Intelligence.",
        },
        highlights: {
            fr: [
                "Bases de données et systèmes d’information",
                "Java et génie logiciel",
                "Réseaux et infrastructures",
                "Business Intelligence",
                "Management des systèmes d’information",
            ],
            en: [
                "Databases and information systems",
                "Java and software engineering",
                "Networks and infrastructure",
                "Business Intelligence",
                "Information systems management",
            ],
        },
        status: "current",
    },

    {
        year: "2026",
        period: {
            fr: "Juillet 2026",
            en: "July 2026",
        },
        title: {
            fr: "Stage Data Engineering",
            en: "Data Engineering Internship",
        },
        institution: {
            fr: "OCP Group",
            en: "OCP Group",
        },
        description: {
            fr: "Conception et implémentation d’une plateforme Lakehouse moderne dédiée à l’ingestion, au traitement batch et temps réel, au stockage et à l’analyse de données industrielles.",
            en: "Design and implementation of a modern Lakehouse platform for industrial data ingestion, batch and real-time processing, storage and analytics.",
        },
        highlights: {
            fr: [
                "Architecture Lakehouse",
                "Pipelines batch avec Apache Spark",
                "Streaming avec Apache Kafka",
                "Orchestration avec Apache Airflow",
                "Visualisation avec Power BI",
            ],
            en: [
                "Lakehouse architecture",
                "Batch pipelines with Apache Spark",
                "Streaming with Apache Kafka",
                "Orchestration with Apache Airflow",
                "Visualization with Power BI",
            ],
        },
        status: "current",
    },

    {
        year: "2028",
        period: {
            fr: "Objectif",
            en: "Goal",
        },
        title: {
            fr: "Diplôme d’ingénieure",
            en: "Engineering Degree",
        },
        institution: {
            fr: "ENSA Khouribga",
            en: "ENSA Khouribga",
        },
        description: {
            fr: "Obtention du diplôme d’ingénieure en Management et Gouvernance des Systèmes d’Information, avec une spécialisation professionnelle orientée Data Engineering et Cloud.",
            en: "Engineering degree in Information Systems Management and Governance, with a professional focus on Data Engineering and Cloud.",
        },
        highlights: {
            fr: [
                "Data Engineering",
                "Cloud Computing",
                "Big Data",
                "Business Intelligence",
                "Intelligence artificielle",
            ],
            en: [
                "Data Engineering",
                "Cloud Computing",
                "Big Data",
                "Business Intelligence",
                "Artificial Intelligence",
            ],
        },
        status: "future",
    },
];

export const education = {
    institution: "ENSA Khouribga",

    schoolName: {
        fr: "École Nationale des Sciences Appliquées de Khouribga",
        en: "National School of Applied Sciences of Khouribga",
    },

    degree: {
        fr: "Diplôme d’ingénieure en Management et Gouvernance des Systèmes d’Information",
        en: "Engineering Degree in Information Systems Management and Governance",
    },

    period: "2023 – 2028",

    description: {
        fr: "Formation d’ingénieure combinant informatique, systèmes d’information, gouvernance, management, bases de données, développement logiciel, réseaux et outils décisionnels.",
        en: "Engineering program combining computer science, information systems, governance, management, databases, software development, networks and decision-support tools.",
    },

    specializations: [
        "Information Systems",
        "Data Engineering",
        "Cloud",
        "Big Data",
        "Business Intelligence",
    ],
};

export const internship = {
    company: "OCP Group",

    role: {
        fr: "Stagiaire Data Engineering",
        en: "Data Engineering Intern",
    },

    location: {
        fr: "Khouribga, Maroc",
        en: "Khouribga, Morocco",
    },

    period: {
        fr: "Juillet 2026",
        en: "July 2026",
    },

    subject: {
        fr: "Conception et implémentation d’une plateforme Lakehouse moderne sur Microsoft Azure pour l’ingestion, le traitement batch et temps réel, le stockage et l’analyse des données industrielles.",
        en: "Design and implementation of a modern Microsoft Azure Lakehouse platform for industrial data ingestion, batch and real-time processing, storage and analytics.",
    },

    description: {
        fr: "Ce stage m’a permis d’appliquer une démarche complète de Data Engineering : analyse du besoin, conception d’architecture, modélisation des données, développement des pipelines, orchestration des traitements et création de tableaux de bord décisionnels.",
        en: "This internship enabled me to apply a complete Data Engineering workflow: requirements analysis, architecture design, data modeling, pipeline development, workflow orchestration and decision-support dashboard creation.",
    },

    responsibilities: {
        fr: [
            "Conception de l’architecture globale du Lakehouse industriel",
            "Création et alimentation d’une base PostgreSQL",
            "Développement des pipelines d’ingestion batch avec Apache Spark",
            "Mise en place d’un pipeline de données temps réel avec Kafka",
            "Organisation des données en couches Bronze, Silver et Gold",
            "Orchestration des traitements avec Apache Airflow",
            "Création de tableaux de bord industriels dans Power BI",
            "Conteneurisation de l’environnement avec Docker",
        ],

        en: [
            "Designed the global industrial Lakehouse architecture",
            "Created and populated a PostgreSQL database",
            "Developed batch ingestion pipelines with Apache Spark",
            "Implemented a real-time data pipeline with Kafka",
            "Organized data into Bronze, Silver and Gold layers",
            "Orchestrated workflows with Apache Airflow",
            "Created industrial dashboards in Power BI",
            "Containerized the environment with Docker",
        ],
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
        "Python",
        "SQL",
    ],
};

/*
  Remplace ces certifications par les noms exacts inscrits
  sur tes certificats et ajoute leurs liens dans credentialUrl.
*/
export const certifications: Certification[] = [
    {
        name: "AI for Business Professionals",
        issuer: "HP LIFE",
        year: "2026",

        description: {
            fr: "Certification consacrée à l’utilisation de l’intelligence artificielle dans un contexte professionnel, au prompt engineering, aux usages responsables de l’IA et à ses applications pratiques en entreprise.",
            en: "Certification focused on the use of artificial intelligence in business, prompt engineering, responsible AI practices and practical professional applications.",
        },

        credentialId: "308af2cb-7936-4a6d-94a3-5de243e5e79e",
    },

    {
        name: "AI for Beginners",
        issuer: "HP LIFE",
        year: "2026",

        description: {
            fr: "Formation couvrant les principes fondamentaux de l’intelligence artificielle, ses domaines d’application, les concepts liés aux données ainsi que les enjeux éthiques associés.",
            en: "Training covering artificial intelligence fundamentals, its main applications, data-related concepts and the ethical considerations associated with AI.",
        },

        credentialId: "95a036de-7898-48ff-90c0-e1896336f36d",
    },

    {
        name: "Introduction to Python",
        issuer: "365 Data Science",
        year: "2025",

        description: {
            fr: "Certification portant sur les fondamentaux de Python, la manipulation des variables, les structures de contrôle, les fonctions et les bases de l’analyse de données.",
            en: "Certification covering Python fundamentals, variables, control structures, functions and the foundations of data analysis.",
        },

        credentialId: "CC-836D7CBF1F",
    },

    {
        name: "ISO/IEC 42001:2023 Lead Auditor",
        issuer: "Mastermind",
        year: "2025",

        description: {
            fr: "Certification consacrée à l’audit des systèmes de management de l’intelligence artificielle selon la norme ISO/IEC 42001:2023, à la gouvernance de l’IA et à la gestion des risques associés.",
            en: "Certification focused on auditing artificial intelligence management systems according to ISO/IEC 42001:2023, AI governance and related risk management.",
        },

        credentialId: "cxrf2xdh9f",
        expiration: {
            fr: "Expiration : novembre 2028",
            en: "Expires: November 2028",
        },
    },

    {
        name: "ISO/IEC 27001:2022 Lead Auditor",
        issuer: "Mastermind",
        year: "2025",

        description: {
            fr: "Certification portant sur l’audit des systèmes de management de la sécurité de l’information, l’évaluation des risques et les exigences de la norme ISO/IEC 27001:2022.",
            en: "Certification covering information security management system auditing, risk assessment and the requirements of ISO/IEC 27001:2022.",
        },

        credentialId: "ajspo6bqdz",
    },
];


export const languages: Language[] = [
    {
        code: "AR",
        name: {
            fr: "Arabe",
            en: "Arabic",
        },
        level: {
            fr: "Langue maternelle",
            en: "Native",
        },
    },

    {
        code: "FR",
        name: {
            fr: "Français",
            en: "French",
        },
        level: {
            fr: "Courant",
            en: "Professional working proficiency",
        },
    },

    {
        code: "EN",
        name: {
            fr: "Anglais",
            en: "English",
        },
        level: {
            fr: "Intermédiaire",
            en: "Intermediate",
        },
    },
];